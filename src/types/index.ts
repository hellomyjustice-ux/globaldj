import type { LangCode } from '../i18n';

/** contents.status — 콘텐츠 게시 상태 (원 기획서 13.2) */
export type ContentStatus =
  | 'draft'
  | 'translated'
  | 'review_pending'
  | 'published'
  | 'rejected'
  | 'archived'
  | 'expired';

export type ContentType = 'news' | 'event' | 'place' | 'living' | 'visa';

/** 게시글 공통 (contents 테이블 대응) */
export interface Post {
  id: string;
  source_id?: string | null;
  content_type: ContentType;
  category: string;
  slug: string;
  original_language: LangCode;
  original_title: string;
  original_summary?: string | null;
  original_body?: string | null;
  source_url?: string | null;
  source_published_at?: string | null;
  featured_image_url?: string | null;
  status: ContentStatus;
  requires_review: boolean;
  published_at?: string | null;
  created_at: string;
  updated_at: string;
}

/** 번역 (content_translations 테이블 대응) */
export interface PostTranslation {
  id: string;
  content_id: string;
  language_code: LangCode;
  title: string;
  summary?: string | null;
  body?: string | null;
  translation_provider?: string | null;
  translation_status?: string | null;
}

/** 상담 신청 (consultation_requests 테이블 대응) */
export interface ConsultationRequest {
  id?: string;
  name: string;
  contact: string; // 이메일 또는 전화번호
  preferred_language: LangCode;
  consultation_category: string; // t_reg | t_ext | ...
  message?: string;
  privacy_consent: boolean;
  status?: 'new' | 'contacted' | 'in_progress' | 'completed' | 'closed' | 'spam';
  created_at?: string;
}

/** 상담 폼 입력값 (프론트 전용) */
export interface ConsultationForm {
  name: string;
  contact: string;
  prefLang: LangCode;
  type: string;
  message: string;
  consent: boolean;
}

/** 관리자 프로필 (Supabase Auth user + profiles) */
export interface AdminProfile {
  id: string;
  email: string;
  role: 'admin' | 'editor';
}

/** TourAPI 또는 수동 입력 주말 행사 (events 테이블) */
export interface WeekendEvent {
  id: string;
  external_id?: string | null;
  source: 'tourapi' | 'daejeon_tour' | 'manual';
  title: string;
  title_en?: string | null;
  description?: string | null;
  event_start_date: string;
  event_end_date: string;
  venue_name?: string | null;
  addr1?: string | null;
  first_image?: string | null;
  cpyrht_div_cd?: string | null;
  image_status: 'approved' | 'review_required' | 'fallback' | 'rejected';
  category?: string[] | null;
  is_free?: boolean | null;
  official_url?: string | null;
  is_active: boolean;
}

/** 대전시 보도자료 (press_releases 테이블) */
export interface PressRelease {
  id: string;
  external_id?: string | null;
  title: string;
  department?: string | null;
  published_at: string;
  source_url: string;
  is_active: boolean;
}
