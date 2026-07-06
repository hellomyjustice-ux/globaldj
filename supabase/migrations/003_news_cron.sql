-- ============================================================
-- Migration 003: 뉴스 자동 수집 cron 등록
-- 매일 오전 5시 KST (= 20:00 UTC) 에 sync-news Edge Function 실행
--
-- 실행 전 준비:
--   1. Supabase Dashboard > Database > Extensions 에서
--      pg_cron, pg_net 이 활성화되어 있는지 확인
--   2. 아래 두 플레이스홀더를 실제 값으로 교체한 뒤 SQL Editor 에서 실행
--      - YOUR_SUPABASE_PROJECT_URL  (예: https://abcdefgh.supabase.co)
--      - YOUR_SUPABASE_ANON_KEY     (Settings > API > anon public)
-- ============================================================

-- pg_cron 확장 활성화 (이미 켜져 있으면 무시)
CREATE EXTENSION IF NOT EXISTS pg_cron;
CREATE EXTENSION IF NOT EXISTS pg_net;

-- 기존 job 있으면 삭제 후 재등록 (중복 방지)
SELECT cron.unschedule('sync-daejeon-news-daily')
  WHERE EXISTS (
    SELECT 1 FROM cron.job WHERE jobname = 'sync-daejeon-news-daily'
  );

-- 매일 20:00 UTC (= 다음날 05:00 KST) 에 실행
SELECT cron.schedule(
  'sync-daejeon-news-daily',
  '0 20 * * *',
  $$
  SELECT net.http_post(
    url     := 'YOUR_SUPABASE_PROJECT_URL/functions/v1/sync-news',
    headers := '{"Authorization": "Bearer YOUR_SUPABASE_ANON_KEY", "Content-Type": "application/json"}'::jsonb,
    body    := '{}'::jsonb
  );
  $$
);

-- 등록 결과 확인
SELECT jobid, jobname, schedule, active
FROM cron.job
WHERE jobname = 'sync-daejeon-news-daily';
