/**
 * Supabase Edge Function: sync-news
 *
 * Google News RSS에서 대전 관련 최신 뉴스를 수집하여 press_releases 테이블에 저장합니다.
 * 매일 오전 5시 KST (= 20:00 UTC) 에 pg_cron으로 자동 실행됩니다.
 *
 * 환경변수:
 *   SUPABASE_URL              (자동 주입)
 *   SUPABASE_SERVICE_ROLE_KEY (자동 주입)
 */

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// ── RSS 수집 대상 ──────────────────────────────────────────────────────────────
// Google News RSS: API 키 불필요, 무료, 실시간 갱신
const RSS_SOURCES = [
  {
    url: 'https://news.google.com/rss/search?q=대전&hl=ko&gl=KR&ceid=KR:ko',
    prefix: 'gnews_dj',
  },
  {
    url: 'https://news.google.com/rss/search?q=대전시+정책&hl=ko&gl=KR&ceid=KR:ko',
    prefix: 'gnews_djp',
  },
];

// 대전시 공식 보도자료 (백업 소스)
const DAEJEON_PRESS_URL =
  'https://www.daejeon.go.kr/drh/board/boardNormalList.do?boardId=normal_0189&menuSeq=1632';

interface NewsItem {
  externalId: string;
  title: string;
  department: string; // 출처 언론사 또는 부서명
  publishedAt: string; // YYYY-MM-DD
  sourceUrl: string;
}

// ── Google News RSS 파서 ───────────────────────────────────────────────────────

function extractTag(xml: string, tag: string): string {
  const re = new RegExp(
    `<${tag}[^>]*>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?<\\/${tag}>`,
    'i',
  );
  return (re.exec(xml)?.[1] ?? '').trim();
}

function stripTags(s: string): string {
  return s.replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
}

function toDateString(raw: string): string | null {
  if (!raw) return null;
  const d = new Date(raw);
  if (isNaN(d.getTime())) return null;
  return d.toISOString().slice(0, 10);
}

// Google 뉴스 제목은 "기사 제목 - 언론사" 형식이므로 언론사를 분리
function splitTitleSource(rawTitle: string): { title: string; fallbackSource: string } {
  const idx = rawTitle.lastIndexOf(' - ');
  if (idx > 10) {
    return {
      title: rawTitle.slice(0, idx).trim(),
      fallbackSource: rawTitle.slice(idx + 3).trim(),
    };
  }
  return { title: rawTitle, fallbackSource: '' };
}

function parseRssItems(xml: string, prefix: string): NewsItem[] {
  const items: NewsItem[] = [];
  const itemRe = /<item>([\s\S]*?)<\/item>/gi;
  let match: RegExpExecArray | null;

  while ((match = itemRe.exec(xml)) !== null) {
    const block = match[1];

    const rawTitle = stripTags(extractTag(block, 'title'));
    const link = extractTag(block, 'link') || extractTag(block, 'guid');
    const pubDateRaw = extractTag(block, 'pubDate');
    const sourceName = stripTags(extractTag(block, 'source'));

    if (!rawTitle || !link) continue;

    const publishedAt = toDateString(pubDateRaw);
    if (!publishedAt) continue;

    // 3일 이상 지난 기사는 수집 제외 (초기 로드 과부하 방지)
    const ageMs = Date.now() - new Date(publishedAt).getTime();
    if (ageMs > 3 * 24 * 60 * 60 * 1000) continue;

    const { title, fallbackSource } = splitTitleSource(rawTitle);
    const department = sourceName || fallbackSource || '외부뉴스';

    // external_id: prefix + URL의 마지막 경로 부분 (충돌 방지)
    const urlHash = btoa(encodeURIComponent(link)).replace(/[^a-zA-Z0-9]/g, '').slice(0, 40);
    const externalId = `${prefix}_${urlHash}`;

    items.push({ externalId, title, department, publishedAt, sourceUrl: link });
  }

  return items;
}

async function fetchGoogleNews(): Promise<NewsItem[]> {
  const results: NewsItem[] = [];

  for (const src of RSS_SOURCES) {
    try {
      const res = await fetch(src.url, {
        headers: { 'User-Agent': 'DaejeonGlobalGuide/1.0 (news-sync)' },
      });
      if (!res.ok) {
        console.warn(`RSS fetch failed [${src.url}]: ${res.status}`);
        continue;
      }
      const xml = await res.text();
      const items = parseRssItems(xml, src.prefix);
      results.push(...items);
    } catch (e) {
      console.warn(`RSS error [${src.url}]:`, e);
    }
  }

  // external_id 중복 제거
  const seen = new Set<string>();
  return results.filter((item) => {
    if (seen.has(item.externalId)) return false;
    seen.add(item.externalId);
    return true;
  });
}

// ── 대전시 공식 보도자료 스크래퍼 (백업) ─────────────────────────────────────

function parsePressHtml(html: string): NewsItem[] {
  const items: NewsItem[] = [];
  const rowRe = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
  const linkRe = /href=["']([^"'#][^"']*)["']/i;

  let rowMatch: RegExpExecArray | null;
  while ((rowMatch = rowRe.exec(html)) !== null) {
    const row = rowMatch[1];
    const cells: string[] = [];
    const rawCells: string[] = [];
    const tdRe = /<td[^>]*>([\s\S]*?)<\/td>/gi;
    let tdMatch: RegExpExecArray | null;
    while ((tdMatch = tdRe.exec(row)) !== null) {
      rawCells.push(tdMatch[1]);
      cells.push(stripTags(tdMatch[1]));
    }
    if (cells.length < 4) continue;
    const idStr = cells[0].replace(/\s/g, '');
    if (!idStr || isNaN(Number(idStr))) continue;

    const titleRaw = rawCells[1] ?? '';
    const linkMatch = linkRe.exec(titleRaw);
    const href = linkMatch ? linkMatch[1].trim() : '';
    const title = cells[1] || '';
    if (!title) continue;

    const dept = cells[2] || '대전광역시';
    const dateRaw = cells[cells.length - 1] || '';
    const published = dateRaw.replace(/\./g, '-').slice(0, 10);
    if (!published.match(/^\d{4}-\d{2}-\d{2}$/)) continue;

    const fullHref = href
      ? href.startsWith('http') ? href : `https://www.daejeon.go.kr${href}`
      : DAEJEON_PRESS_URL;

    items.push({
      externalId: `daejeon_press_${idStr}`,
      title,
      department: dept,
      publishedAt: published,
      sourceUrl: fullHref,
    });
  }
  return items;
}

async function fetchDaejeonPress(): Promise<NewsItem[]> {
  try {
    const res = await fetch(DAEJEON_PRESS_URL, {
      headers: { 'User-Agent': 'DaejeonGlobalGuide/1.0 (press-release-sync)' },
    });
    if (!res.ok) return [];
    const html = await res.text();
    return parsePressHtml(html);
  } catch {
    return [];
  }
}

// ── Edge Function 진입점 ──────────────────────────────────────────────────────

Deno.serve(async (req) => {
  if (req.method !== 'POST' && req.method !== 'GET') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    );

    // 병렬 수집
    const [rssItems, pressItems] = await Promise.all([
      fetchGoogleNews(),
      fetchDaejeonPress(),
    ]);

    const allItems = [...rssItems, ...pressItems];
    let upserted = 0;
    let errors = 0;

    for (const item of allItems) {
      const { error } = await supabase.from('press_releases').upsert(
        {
          external_id: item.externalId,
          title: item.title,
          department: item.department,
          published_at: item.publishedAt,
          source_url: item.sourceUrl,
          is_active: true,
          last_synced_at: new Date().toISOString(),
        },
        { onConflict: 'external_id', ignoreDuplicates: false },
      );
      if (error) { errors++; console.error('upsert error:', error.message); }
      else upserted++;
    }

    return new Response(
      JSON.stringify({
        ok: true,
        rss: rssItems.length,
        press: pressItems.length,
        total: allItems.length,
        upserted,
        errors,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  } catch (err) {
    console.error('sync-news fatal:', err);
    return new Response(
      JSON.stringify({ ok: false, error: String(err) }),
      { status: 500 },
    );
  }
});
