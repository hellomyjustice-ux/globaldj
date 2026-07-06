import { getClient } from '../lib/supabase';
import type { ContentType, Post, PostTranslation } from '../types';
import type { LangCode } from '../i18n';

/**
 * 게시글 서비스 (contents / content_translations 테이블).
 *
 * TODO(supabase):
 *  - contents, content_translations 테이블 + RLS 생성
 *  - 일반 콘텐츠는 status='published' 만 공개, 비자·행정은 관리자 승인 후 공개
 */

const TABLE = 'contents';

interface ListOptions {
  type?: ContentType;
  category?: string;
  limit?: number;
  lang?: LangCode; // 번역 조인 시 사용
}

/** 공개된 게시글 목록 */
export async function listPosts(opts: ListOptions = {}): Promise<Post[]> {
  const { type, category, limit = 20 } = opts;
  let query = getClient()
    .from(TABLE)
    .select('*')
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .limit(limit);

  if (type) query = query.eq('content_type', type);
  if (category) query = query.eq('category', category);

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as Post[];
}

/** slug 로 단일 게시글 조회 */
export async function getPost(slug: string): Promise<Post | null> {
  const { data, error } = await getClient().from(TABLE).select('*').eq('slug', slug).maybeSingle();
  if (error) throw error;
  return (data as Post) ?? null;
}

/** 특정 게시글의 언어별 번역 조회 */
export async function getTranslation(
  contentId: string,
  lang: LangCode
): Promise<PostTranslation | null> {
  const { data, error } = await getClient()
    .from('content_translations')
    .select('*')
    .eq('content_id', contentId)
    .eq('language_code', lang)
    .maybeSingle();
  if (error) throw error;
  return (data as PostTranslation) ?? null;
}

/** 게시글 작성 (관리자) */
export async function createPost(payload: Partial<Post>): Promise<Post> {
  const { data, error } = await getClient().from(TABLE).insert(payload).select().single();
  if (error) throw error;
  return data as Post;
}

/** 게시글 수정 (관리자) */
export async function updatePost(id: string, patch: Partial<Post>): Promise<Post> {
  const { data, error } = await getClient().from(TABLE).update(patch).eq('id', id).select().single();
  if (error) throw error;
  return data as Post;
}
