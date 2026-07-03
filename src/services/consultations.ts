import { getClient, isSupabaseConfigured } from '../lib/supabase';
import type { ConsultationForm, ConsultationRequest } from '../types';

/**
 * 상담 신청 서비스 (consultation_requests 테이블).
 *
 * 개인정보이므로 RLS 로 관리자만 조회 가능하게 설정하고,
 * 익명 사용자에게는 INSERT 만 허용해야 합니다.
 *
 * TODO(supabase):
 *  - consultation_requests 테이블 생성 + RLS (anon: insert only / admin: all)
 *  - 접수 후 관리자 이메일 알림(Edge Function 또는 n8n) 연결
 */
const TABLE = 'consultation_requests';

/** 폼 입력값 → DB payload 변환 */
export function toPayload(form: ConsultationForm): ConsultationRequest {
  return {
    name: form.name.trim(),
    contact: form.contact.trim(),
    preferred_language: form.prefLang,
    consultation_category: form.type,
    message: form.message.trim(),
    privacy_consent: form.consent,
    status: 'new',
  };
}

/**
 * 상담 신청 저장.
 * Supabase 미설정 시에는 콘솔에 남기고 성공으로 간주(프론트 데모 동작 유지).
 */
export async function submitConsultation(form: ConsultationForm): Promise<void> {
  const payload = toPayload(form);

  if (!isSupabaseConfigured) {
    // eslint-disable-next-line no-console
    console.warn('[consultations] Supabase 미설정 — 저장 생략(데모). payload:', payload);
    return;
  }

  const { error } = await getClient().from(TABLE).insert(payload);
  if (error) throw error;
}

/** 관리자용: 상담 목록 조회 */
export async function listConsultations(): Promise<ConsultationRequest[]> {
  const { data, error } = await getClient()
    .from(TABLE)
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as ConsultationRequest[];
}
