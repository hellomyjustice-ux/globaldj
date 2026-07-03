-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
-- 001_events_and_news.sql
-- Supabase SQL Editor 에서 실행하세요
-- ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

-- ── 상담 신청 테이블 (아직 없는 경우) ────────────────
CREATE TABLE IF NOT EXISTS consultation_requests (
  id                   uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name                 text NOT NULL,
  contact              text NOT NULL,
  preferred_language   text NOT NULL DEFAULT 'ko',
  consultation_category text NOT NULL,
  message              text,
  privacy_consent      boolean NOT NULL DEFAULT false,
  status               text NOT NULL DEFAULT 'new',
  created_at           timestamptz DEFAULT now(),
  updated_at           timestamptz DEFAULT now()
);

-- ── 이번 주말 행사 (TourAPI + 수동) ─────────────────
CREATE TABLE IF NOT EXISTS events (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  external_id      text UNIQUE,
  source           text NOT NULL DEFAULT 'tourapi',
  title            text NOT NULL,
  title_en         text,
  title_zh         text,
  title_ja         text,
  title_vi         text,
  description      text,
  event_start_date date NOT NULL,
  event_end_date   date NOT NULL,
  venue_name       text,
  addr1            text,
  addr2            text,
  map_x            numeric,
  map_y            numeric,
  tel              text,
  first_image      text,
  first_image2     text,
  cpyrht_div_cd    text,
  image_status     text NOT NULL DEFAULT 'review_required',
  category         text[],
  is_free          boolean,
  official_url     text,
  source_name      text,
  source_url       text,
  is_active        boolean NOT NULL DEFAULT true,
  last_synced_at   timestamptz DEFAULT now(),
  created_at       timestamptz DEFAULT now(),
  updated_at       timestamptz DEFAULT now()
);

-- ── 대전시 보도자료 ──────────────────────────────────
CREATE TABLE IF NOT EXISTS press_releases (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  external_id    text UNIQUE,
  title          text NOT NULL,
  title_en       text,
  title_zh       text,
  title_ja       text,
  title_vi       text,
  department     text,
  published_at   date NOT NULL,
  source_url     text NOT NULL,
  has_attachment boolean DEFAULT false,
  is_active      boolean NOT NULL DEFAULT true,
  last_synced_at timestamptz DEFAULT now(),
  created_at     timestamptz DEFAULT now()
);

-- ── 이메일 발송 로그 ─────────────────────────────────
CREATE TABLE IF NOT EXISTS email_logs (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  consultation_id   uuid REFERENCES consultation_requests(id),
  recipient         text NOT NULL,
  subject           text,
  status            text NOT NULL,
  error_message     text,
  sent_at           timestamptz DEFAULT now()
);

-- ── RLS 활성화 ───────────────────────────────────────
ALTER TABLE consultation_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE events                ENABLE ROW LEVEL SECURITY;
ALTER TABLE press_releases        ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_logs            ENABLE ROW LEVEL SECURITY;

-- ── 정책 ────────────────────────────────────────────
-- 상담 신청: 익명 사용자 INSERT 허용
DROP POLICY IF EXISTS "consult_anon_insert" ON consultation_requests;
CREATE POLICY "consult_anon_insert"
  ON consultation_requests FOR INSERT
  WITH CHECK (true);

-- 행사: 누구나 읽기
DROP POLICY IF EXISTS "events_public_read" ON events;
CREATE POLICY "events_public_read"
  ON events FOR SELECT
  USING (is_active = true);

-- 보도자료: 누구나 읽기
DROP POLICY IF EXISTS "press_public_read" ON press_releases;
CREATE POLICY "press_public_read"
  ON press_releases FOR SELECT
  USING (is_active = true);

-- ── 인덱스 ──────────────────────────────────────────
CREATE INDEX IF NOT EXISTS events_date_idx       ON events (event_start_date, event_end_date);
CREATE INDEX IF NOT EXISTS press_published_idx   ON press_releases (published_at DESC);
CREATE INDEX IF NOT EXISTS consult_created_idx   ON consultation_requests (created_at DESC);
