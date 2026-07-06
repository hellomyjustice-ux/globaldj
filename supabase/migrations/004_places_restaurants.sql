-- ============================================================
-- Migration 004: places + restaurants 테이블
-- TourAPI / Kakao Local API / Google Places 수집 데이터 저장
-- ============================================================

-- ── 관광지·명소 ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS places (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  external_id     text UNIQUE NOT NULL,
  source          text NOT NULL DEFAULT 'tourapi',   -- tourapi | manual
  content_type_id text,                              -- 12=관광지 14=문화 28=레포츠
  title           text NOT NULL,
  addr            text,
  tel             text,
  image_url       text,
  image_status    text NOT NULL DEFAULT 'pending',   -- approved | pending | fallback
  map_x           numeric,
  map_y           numeric,
  category        text NOT NULL DEFAULT 'culture',   -- nature | culture | family | drive | sports
  official_url    text,
  is_active       boolean NOT NULL DEFAULT true,
  last_synced_at  timestamptz DEFAULT now(),
  created_at      timestamptz DEFAULT now()
);

-- ── 맛집·카페 ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS restaurants (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  external_id      text UNIQUE NOT NULL,
  source           text NOT NULL DEFAULT 'kakao',    -- tourapi | kakao | google | manual
  name             text NOT NULL,
  category         text NOT NULL DEFAULT 'korean',   -- korean | chinese | japanese | western | cafe
  addr             text,
  phone            text,
  image_url        text,
  map_x            numeric,
  map_y            numeric,
  place_url        text,                             -- 카카오맵 or Google Maps URL
  is_daejeon_taste boolean NOT NULL DEFAULT false,   -- 대전의 맛 인증 여부
  is_active        boolean NOT NULL DEFAULT true,
  last_synced_at   timestamptz DEFAULT now(),
  created_at       timestamptz DEFAULT now()
);

-- ── RLS ───────────────────────────────────────────────────────
ALTER TABLE places      ENABLE ROW LEVEL SECURITY;
ALTER TABLE restaurants ENABLE ROW LEVEL SECURITY;

CREATE POLICY "places_public_read"
  ON places FOR SELECT USING (is_active = true);

CREATE POLICY "restaurants_public_read"
  ON restaurants FOR SELECT USING (is_active = true);

-- ── 인덱스 ────────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS places_category_idx   ON places (category);
CREATE INDEX IF NOT EXISTS places_synced_idx     ON places (last_synced_at DESC);
CREATE INDEX IF NOT EXISTS restaurants_cat_idx   ON restaurants (category);
CREATE INDEX IF NOT EXISTS restaurants_synced_idx ON restaurants (last_synced_at DESC);

-- ── cron: 매주 월요일 02:00 UTC (= 11:00 KST) 관광지 동기화 ──
SELECT cron.schedule(
  'sync-daejeon-places-weekly',
  '0 2 * * 1',
  $$
  SELECT net.http_post(
    url     := current_setting('app.supabase_url', true) || '/functions/v1/sync-places',
    headers := jsonb_build_object(
      'Authorization', 'Bearer ' || current_setting('app.anon_key', true),
      'Content-Type', 'application/json'
    ),
    body    := '{}'::jsonb
  );
  $$
);

-- ── cron: 매주 화요일 02:00 UTC (= 11:00 KST) 맛집 동기화 ──
SELECT cron.schedule(
  'sync-daejeon-restaurants-weekly',
  '0 2 * * 2',
  $$
  SELECT net.http_post(
    url     := current_setting('app.supabase_url', true) || '/functions/v1/sync-restaurants',
    headers := jsonb_build_object(
      'Authorization', 'Bearer ' || current_setting('app.anon_key', true),
      'Content-Type', 'application/json'
    ),
    body    := '{}'::jsonb
  );
  $$
);
