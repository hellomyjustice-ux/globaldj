/**
 * Supabase Edge Function: send-email
 *
 * 트리거: consultation_requests 테이블 INSERT 후 Database Webhook으로 호출
 * 목적: 상담 신청 내용을 msc2006@naver.com 으로 이메일 발송
 *
 * 환경변수 (Supabase 대시보드 > Edge Functions > Secrets):
 *   RESEND_API_KEY         Resend API 키
 *   CONTACT_RECIPIENT_EMAIL 수신 이메일 (기본: msc2006@naver.com)
 *   EMAIL_FROM              발신 주소 (예: noreply@yourdomain.com)
 *   SUPABASE_URL            자동 주입
 *   SUPABASE_SERVICE_ROLE_KEY 자동 주입
 */

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const RECIPIENT = Deno.env.get('CONTACT_RECIPIENT_EMAIL') ?? 'msc2006@naver.com';
const RESEND_KEY = Deno.env.get('RESEND_API_KEY') ?? '';
const FROM = Deno.env.get('EMAIL_FROM') ?? 'noreply@daejeon-global-guide.kr';

Deno.serve(async (req) => {
  try {
    if (req.method !== 'POST') {
      return new Response('Method Not Allowed', { status: 405 });
    }

    const payload = await req.json();

    // Supabase Webhook payload: { type, table, record, ... }
    const record = payload?.record;
    if (!record) {
      return new Response('Bad Request: no record', { status: 400 });
    }

    const { id, name, contact, preferred_language, consultation_category, message } = record;

    const html = `
      <h2>새 상담 신청이 접수되었습니다</h2>
      <table style="border-collapse:collapse;width:100%;max-width:560px">
        <tr><th style="text-align:left;padding:8px;border-bottom:1px solid #eee;width:130px">이름</th><td style="padding:8px;border-bottom:1px solid #eee">${name}</td></tr>
        <tr><th style="text-align:left;padding:8px;border-bottom:1px solid #eee">연락처</th><td style="padding:8px;border-bottom:1px solid #eee">${contact}</td></tr>
        <tr><th style="text-align:left;padding:8px;border-bottom:1px solid #eee">선호 언어</th><td style="padding:8px;border-bottom:1px solid #eee">${preferred_language}</td></tr>
        <tr><th style="text-align:left;padding:8px;border-bottom:1px solid #eee">상담 종류</th><td style="padding:8px;border-bottom:1px solid #eee">${consultation_category}</td></tr>
        <tr><th style="text-align:left;padding:8px">문의 내용</th><td style="padding:8px">${message ?? '(없음)'}</td></tr>
      </table>
      <p style="color:#667085;font-size:13px;margin-top:20px">신청 ID: ${id}<br>접수 시각: ${new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })}</p>
    `;

    const emailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${RESEND_KEY}`,
      },
      body: JSON.stringify({
        from: FROM,
        to: [RECIPIENT],
        subject: `[상담 신청] ${name} — ${consultation_category}`,
        html,
      }),
    });

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    );

    if (emailRes.ok) {
      await supabase.from('email_logs').insert({
        consultation_id: id,
        recipient: RECIPIENT,
        subject: `[상담 신청] ${name}`,
        status: 'sent',
      });
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    } else {
      const errText = await emailRes.text();
      await supabase.from('email_logs').insert({
        consultation_id: id,
        recipient: RECIPIENT,
        status: 'failed',
        error_message: errText,
      });
      return new Response(JSON.stringify({ ok: false, error: errText }), { status: 500 });
    }
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: String(err) }), { status: 500 });
  }
});
