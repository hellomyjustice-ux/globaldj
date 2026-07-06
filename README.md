# Daejeon Global Guide

> 외국인을 위한 대전 생활 가이드 — 대전의 뉴스, 명소, 맛집, 비자·행정 서비스를 한곳에서.
> **Live. Explore. Connect.**

대전에 거주하거나 방문하는 외국인을 위한 다국어 생활정보·행정상담 웹사이트입니다.
현재 저장소는 **홈 화면(반응형, 다국어, 상담 폼)** 이 구현된 프론트엔드 프로젝트이며,
Supabase(인증·게시글·이미지 업로드)와 자동수집(n8n) 연동을 위한 구조가 준비되어 있습니다.

프로젝트 전반의 상태·설계·다음 단계는 [`HANDOFF.md`](./HANDOFF.md) 를 먼저 읽어주세요.

---

## 기술 스택

- **React 18** + **TypeScript**
- **Vite 5** (개발 서버 / 번들러)
- **Tailwind CSS 3** (설정 완료 — 확장 UI에 사용)
- **@supabase/supabase-js** (인증 / DB / Storage 연동 레이어)
- 폰트: Pretendard (KO/Latin), Noto Sans SC·JP (중국어·일본어 글리프)

## 지원 언어

한국어(ko) · 영어(en) · 중국어 간체(zh) · 일본어(ja) · 베트남어(vi) · 우즈베크어(uz)
선택한 언어는 `localStorage` 에 저장되어 재방문 시 유지됩니다.

---

## 실행 방법

```bash
# 1. 의존성 설치
npm install

# 2. 환경변수 준비 (Supabase 연동 시)
cp .env.example .env
#   → .env 에 VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY 입력

# 3. 개발 서버 실행 (http://localhost:5173)
npm run dev

# 4. 프로덕션 빌드 / 미리보기
npm run build
npm run preview

# 타입 체크만
npm run typecheck
```

> Node.js 18 이상 권장. Supabase 환경변수 없이도 UI는 정상 동작하며,
> 인증·게시글·업로드 호출 시에만 콘솔 경고가 출력됩니다.

---

## 폴더 구조 (요약)

```
src/
├─ components/      UI 컴포넌트 (icons / layout / home / consult)
├─ context/         LanguageContext (다국어 전역 상태)
├─ data/            홈 화면 샘플 콘텐츠 (뉴스·행사·지도 핀 등)
├─ i18n/            번역 사전 (locales/ 6개 언어)
├─ lib/             supabase 클라이언트
├─ services/        auth · posts · storage · consultations (Supabase 연동)
├─ types/           도메인 타입 (DB 스키마 대응)
├─ pages/           HomePage
├─ App.tsx / main.tsx / index.css
public/
└─ images/, logo.svg, favicon.svg   교체 가능한 플레이스홀더 에셋
```

자세한 파일 설명은 [`HANDOFF.md`](./HANDOFF.md) 참고.

---

## 저작권 / 콘텐츠 정책

- 공식 자료는 **요약 + 원문 링크** 방식으로만 사용합니다 (전문 복제 금지).
- 이미지는 저작권이 확인되지 않은 실사 대신 **플레이스홀더**를 사용 중입니다.
- 비자·행정 정보는 자동 게시하지 않고 **관리자 검수 후 공개**하는 구조를 전제로 합니다.
