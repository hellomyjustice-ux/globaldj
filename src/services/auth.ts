import { getClient, isSupabaseConfigured } from '../lib/supabase';
import type { AdminProfile } from '../types';

/**
 * 인증 서비스 (Supabase Auth).
 * 초기에는 관리자 로그인(이메일/비밀번호)에만 사용합니다.
 *
 * TODO(supabase):
 *  - Supabase 프로젝트에서 Email Auth 활성화
 *  - 필요 시 profiles 테이블 + role 컬럼 추가, RLS 로 관리자 보호
 */

export async function signUp(email: string, password: string) {
  const { data, error } = await getClient().auth.signUp({ email, password });
  if (error) throw error;
  return data;
}

export async function signIn(email: string, password: string) {
  const { data, error } = await getClient().auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function signOut() {
  const { error } = await getClient().auth.signOut();
  if (error) throw error;
}

export async function getCurrentUser(): Promise<AdminProfile | null> {
  if (!isSupabaseConfigured) return null;
  const { data } = await getClient().auth.getUser();
  const user = data.user;
  if (!user) return null;
  return {
    id: user.id,
    email: user.email ?? '',
    role: (user.app_metadata?.role as AdminProfile['role']) ?? 'editor',
  };
}

/** 로그인 상태 변화 구독 (관리자 라우팅 가드에 사용) */
export function onAuthChange(cb: (signedIn: boolean) => void) {
  if (!isSupabaseConfigured) return () => {};
  const { data } = getClient().auth.onAuthStateChange((_event, session) => {
    cb(Boolean(session));
  });
  return () => data.subscription.unsubscribe();
}
