import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Supabase 클라이언트 (싱글턴).
 *
 * 환경변수가 없으면 `null` 을 반환합니다 — UI 는 정상 동작하고,
 * 실제 인증/DB/Storage 호출 시에만 services/* 에서 경고를 남깁니다.
 *
 * .env:
 *   VITE_SUPABASE_URL=...
 *   VITE_SUPABASE_ANON_KEY=...
 */
const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url, anonKey)
  : null;

/** 서비스 함수에서 클라이언트가 준비됐는지 확인 */
export function getClient(): SupabaseClient {
  if (!supabase) {
    throw new Error(
      'Supabase 가 설정되지 않았습니다. .env 에 VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY 를 입력하세요.'
    );
  }
  return supabase;
}

export const STORAGE_BUCKET = import.meta.env.VITE_SUPABASE_STORAGE_BUCKET || 'public-images';
