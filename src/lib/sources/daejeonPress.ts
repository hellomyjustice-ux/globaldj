/** 대전시 보도자료 수집 모듈 — 실제 fetch+파싱은 Edge Function에서 실행됩니다 */

export interface RawPressItem {
  externalId: string;
  title: string;
  department: string;
  publishedAt: string; // YYYY-MM-DD
  sourceUrl: string;
}

const BASE_URL = 'https://www.daejeon.go.kr';
const LIST_PATH =
  '/drh/board/boardNormalList.do?boardId=normal_0189&menuSeq=1632';

/** Edge Function 내부에서 호출되는 HTML 파싱 함수 */
export async function fetchPressReleases(
  pageNo = 1,
): Promise<RawPressItem[]> {
  const url = `${BASE_URL}${LIST_PATH}&pageNo=${pageNo}`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'DaejeonGlobalGuide/1.0' },
  });
  if (!res.ok) throw new Error(`fetch failed: ${res.status}`);
  const html = await res.text();
  return parseListHtml(html);
}

function parseListHtml(html: string): RawPressItem[] {
  const items: RawPressItem[] = [];
  const rowRe = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
  const linkRe = /href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/i;
  const stripTags = (s: string) => s.replace(/<[^>]+>/g, '').trim();

  let rowMatch: RegExpExecArray | null;
  while ((rowMatch = rowRe.exec(html)) !== null) {
    const row = rowMatch[1];
    const cells: string[] = [];
    let tdMatch: RegExpExecArray | null;
    const tdRe = /<td[^>]*>([\s\S]*?)<\/td>/gi;
    while ((tdMatch = tdRe.exec(row)) !== null) {
      cells.push(stripTags(tdMatch[1]));
    }

    if (cells.length < 4) continue;
    const idStr = cells[0].trim();
    if (!idStr || isNaN(Number(idStr))) continue;

    const rawTdMatch = /<td[^>]*>([\s\S]*?)<\/td>/gi.exec(row.split('</td>').slice(1).join('</td>') || '');
    const titleCell = rawTdMatch ? rawTdMatch[1] : '';
    const linkMatch = linkRe.exec(titleCell);
    const href = linkMatch ? linkMatch[1] : '';
    const title = stripTags(titleCell) || cells[1];
    const dept = cells[2] || '';
    const dateRaw = cells[cells.length - 1] || '';
    const published = dateRaw.replace(/\./g, '-').slice(0, 10);

    if (!title || !published.match(/^\d{4}-\d{2}-\d{2}$/)) continue;

    items.push({
      externalId: `daejeon_${idStr}`,
      title,
      department: dept,
      publishedAt: published,
      sourceUrl: href
        ? href.startsWith('http') ? href : `${BASE_URL}${href}`
        : `${BASE_URL}${LIST_PATH}`,
    });
  }

  return items;
}
