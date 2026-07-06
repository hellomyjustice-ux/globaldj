-- ============================================================
-- Migration 002: external_resources + page_settings
-- 목적: 생활정보 공식 링크 및 페이지 Hero 이미지를 DB로 관리
-- ============================================================

-- 외부 공식 링크 테이블
-- 초기 데이터는 src/data/livingResources.ts에서 관리하고,
-- 관리자가 이 테이블을 통해 URL 변경·추가를 노코드로 처리함
CREATE TABLE IF NOT EXISTS external_resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,                 -- city-bus, medical, housing 등
  tab text NOT NULL,                         -- transport | housing | medical | support | emergency
  title_ko text NOT NULL,
  title_en text NOT NULL,
  desc_ko text,
  desc_en text,
  official_url text NOT NULL,               -- 메인 공식 URL
  official_name text NOT NULL,              -- 링크 라벨
  is_active boolean DEFAULT true,
  display_order integer DEFAULT 0,
  last_check_status text DEFAULT 'unknown', -- active | broken | redirected | unknown
  last_checked_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 추가 링크 (1:N)
CREATE TABLE IF NOT EXISTS external_resource_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resource_id uuid REFERENCES external_resources(id) ON DELETE CASCADE,
  label_ko text NOT NULL,
  label_en text NOT NULL,
  url text NOT NULL,
  display_order integer DEFAULT 0
);

-- 페이지 Hero 이미지 설정 테이블
-- 초기 설정은 src/data/pageHeroes.ts에 있음;
-- 운영 중 이미지 교체 시 이 테이블을 통해 관리
CREATE TABLE IF NOT EXISTS page_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_key text UNIQUE NOT NULL,             -- news | places | living | visa | faq | contact
  hero_image_path text,                      -- /images/page-heroes/[name].webp
  hero_image_alt text,
  hero_image_position text DEFAULT 'center',
  hero_overlay_color text DEFAULT 'rgba(15,43,91,0.72)',
  hero_fallback_gradient text,
  image_copyright_type text,                 -- CC0 | 공공누리1유형 | etc.
  image_source_name text,
  image_source_url text,
  image_approved_by text,
  image_approved_at timestamptz,
  is_active boolean DEFAULT true,
  updated_at timestamptz DEFAULT now(),
  updated_by text
);

-- 링크 점검 로그
CREATE TABLE IF NOT EXISTS link_check_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resource_id uuid REFERENCES external_resources(id) ON DELETE CASCADE,
  url text NOT NULL,
  http_status integer,
  check_status text NOT NULL,              -- active | broken | redirected | timeout
  redirect_url text,
  response_time_ms integer,
  checked_at timestamptz DEFAULT now()
);

-- RLS
ALTER TABLE external_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE external_resource_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE page_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE link_check_logs ENABLE ROW LEVEL SECURITY;

-- 공개 읽기 (외부 리소스, 페이지 설정)
CREATE POLICY "external_resources_public_read"
  ON external_resources FOR SELECT USING (is_active = true);

CREATE POLICY "external_resource_links_public_read"
  ON external_resource_links FOR SELECT USING (true);

CREATE POLICY "page_settings_public_read"
  ON page_settings FOR SELECT USING (is_active = true);

-- 쓰기는 service_role만 (Edge Function, 관리자 대시보드)
-- link_check_logs는 check-links Edge Function만 삽입

-- updated_at 자동 갱신 트리거
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER external_resources_updated_at
  BEFORE UPDATE ON external_resources
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER page_settings_updated_at
  BEFORE UPDATE ON page_settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- 초기 페이지 설정 (이미지 파일 준비 전 fallback 전용)
INSERT INTO page_settings (page_key, hero_fallback_gradient, hero_overlay_color, is_active)
VALUES
  ('news',    'linear-gradient(135deg,#0F2B5B 0%,#1E5FD8 100%)', 'rgba(15,43,91,0.75)',    true),
  ('places',  'linear-gradient(135deg,#0E7048 0%,#159A60 100%)', 'rgba(14,112,72,0.68)',   true),
  ('living',  'linear-gradient(135deg,#B86E00 0%,#D8931E 100%)', 'rgba(120,65,0,0.72)',    true),
  ('visa',    'linear-gradient(135deg,#0a1e40 0%,#0F2B5B 100%)', 'rgba(10,30,64,0.80)',    true),
  ('faq',     'linear-gradient(135deg,#4C3678 0%,#7B5EA7 100%)', 'rgba(76,54,120,0.72)',   true),
  ('contact', 'linear-gradient(135deg,#0F2B5B 0%,#159A60 100%)', 'rgba(15,43,91,0.72)',    true)
ON CONFLICT (page_key) DO NOTHING;
