# CLAUDE.md

이 파일은 Claude/AI 및 신규 기여자가 이 저장소에서 작업할 때 지켜야 할 규칙을 정의합니다.

## 프로젝트 한 줄 요약

외국인을 위한 대전 생활정보·행정상담 다국어 웹사이트. 정보 제공 → 반복 방문 →
비자·행정 상담 신청(핵심 전환 목표)으로 이어지는 흐름을 설계한다.

## 기술 스택 (고정)

- React 18 + TypeScript + Vite 5
- Tailwind CSS 3
- Supabase (@supabase/supabase-js) — 인증 / DB / Storage
- 임의로 다른 프레임워크(Next.js 등)로 교체하지 말 것. 변경이 필요하면 먼저 논의.

## 코딩 규칙

- **디자인을 그대로 유지한다.** 색상·간격·타이포·레이아웃은 아래 토큰을 벗어나지 않는다.
  - Navy `#0F2B5B`, Blue `#1E5FD8`, Green `#159A60`
  - Background `#F5F7FA`, White `#FFFFFF`, Text `#172033`, Muted `#667085`, Border `#E4E7EC`
  - 카드 radius 14~18px, 버튼 최소 높이 44px, 부드러운 그림자
- 새 UI 문구는 반드시 **6개 언어 사전**(`src/i18n/locales/*`)에 모두 키를 추가한다.
  하드코딩된 표시 문자열 금지 (숫자·날짜 제외).
- 컴포넌트는 함수형 + 타입 명시. 표시 텍스트는 `useLanguage()` 의 `t` 를 통해 가져온다.
- 비자·행정 콘텐츠는 **자동 게시 금지** — 관리자 검수(`review_pending` → `published`) 전제.
- API 키·비밀값은 코드에 넣지 않는다. 모두 `.env`(VITE_ 접두사) 사용.
  `service_role` 키는 절대 프론트엔드(VITE_)에 노출하지 않는다.
- 저작권: 외부 자료는 요약 + 원문 링크. 전문 복제 금지.

## 자주 하는 작업

- **문구 수정**: `src/i18n/locales/<lang>.ts` 의 해당 키를 6개 언어 모두 수정.
- **홈 콘텐츠 변경**: `src/data/home.ts` (구조) + 사전 키(텍스트).
- **Supabase 연동**: `src/services/*` 의 TODO 를 구현하고 `.env` 설정.
- **새 페이지 추가**: `src/pages/` 에 추가 후 `App.tsx` 에 라우팅(react-router) 연결.

## 하지 말 것

- 디자인 토큰을 벗어난 새 색상·폰트 도입
- 사전 키 없이 화면에 문자열 하드코딩
- 비자·행정 정보의 자동 확정 게시
- 시크릿을 클라이언트 번들에 포함
