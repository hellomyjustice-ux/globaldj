# HANDOFF.md — 개발 인수인계 문서

> 이 문서는 디자인 프로토타입을 이어받아 VS Code에서 실제 서비스로 개발하기 위한 안내입니다.
> 처음 합류했다면 이 문서를 끝까지 읽고 `README.md` → 코드 순으로 보세요.

---

## 1. 현재까지 구현된 내용

**홈 화면(`/`)** 이 실제 동작하는 반응형 프론트엔드로 구현되어 있습니다.

- ✅ **헤더** — 로고/슬로건, 전체 메뉴(7개), 언어 선택, 검색 버튼, 스크롤 시 상단 고정(sticky)
- ✅ **다국어 6개 언어** — 한국어·영어·중국어·일본어·베트남어·우즈베크어.
  선택 시 모든 문구가 즉시 전환되고 `localStorage`에 저장되어 재방문에도 유지
- ✅ **메인 비주얼(Hero)** — 대표 문구, 통합검색창, `대전 둘러보기` / `행정사 상담` CTA
- ✅ **핵심 카테고리 스트립** — Local News / This Weekend / Best Restaurants / Living Tips / Visa Help
- ✅ **최신 뉴스** — 카드 3종(대표 이미지·카테고리·제목·게시일)
- ✅ **이번 주말 추천** — 리스트 3종(썸네일·제목·태그)
- ✅ **대전 핫플레이스 지도** — 핀 5개가 표시된 지도 플레이스홀더
- ✅ **생활 정보 바로가기** — 대중교통·쓰레기 배출·병원 찾기·공공기관
- ✅ **행정사 상담 전환 영역** — 서비스 아이콘 4종, 상담 CTA, 연락처/운영시간
- ✅ **상담 신청 모달 폼** — 이름·연락처·상담 종류·선호 언어·문의 내용·개인정보 동의,
  필수값 검증 → 접수 완료 화면까지 실제 동작(현재는 프론트 상태만; DB 저장은 서비스 연결 필요)
- ✅ **뉴스레터 구독** — 입력 → 완료 상태 전환(프론트 상태만)
- ✅ **반응형** — 데스크톱 3단 그리드 / 태블릿·모바일은 햄버거 메뉴 + 하단 고정 상담 버튼
- ✅ **푸터** — 브랜드, 비자·행정 면책 문구, 출처 안내

> 상담 폼·뉴스레터는 UI/검증까지 완성되어 있고, 실제 저장은 `src/services/*` 를 Supabase에 연결하면 동작합니다.

---

## 2. 디자인 콘셉트와 색상

**콘셉트**: “전문적이지만 관공서처럼 딱딱하지 않게. 외국인이 신뢰할 수 있고, 정보가 많아도 복잡해 보이지 않게.”
파란색 계열은 신뢰·정보, 초록색 계열은 생활·상담을 의미합니다. 카드형 레이아웃으로 모바일 가독성을 우선합니다.

**색상 토큰**

| 이름 | 값 | 용도 |
| --- | --- | --- |
| Navy | `#0F2B5B` | 제목, 푸터, 강조 |
| Blue | `#1E5FD8` | 주요 버튼·링크·정보 |
| Green | `#159A60` | 생활·상담(전환) |
| Background | `#F5F7FA` | 페이지 배경 |
| White | `#FFFFFF` | 카드 배경 |
| Text | `#172033` | 본문 |
| Muted Text | `#667085` | 보조 텍스트 |
| Border | `#E4E7EC` | 구분선·테두리 |
| Accent(orange) | `#E8833A` | 맛집 카테고리 |
| Accent(amber) | `#D8931E` | 생활 팁 카테고리 |
| Alert(red) | `#E8443B` | 오류·지도 핀 |

토큰은 `tailwind.config.js`(navy/brandblue/brandgreen…)에도 등록되어 있습니다.

**타이포그래피**: Pretendard(한국어/Latin) + Noto Sans SC·JP(중국어·일본어).
큰 제목은 굵게(800), 본문 15~16px 이상. Hero 제목은 `clamp()`로 반응형 스케일.

**UI 규칙**: 카드 radius 14~18px, 버튼 높이 ≥ 44px, 부드러운 그림자, 넉넉한 여백, hover/focus 상태.

---

## 3. 사용한 기술 스택

- **React 18 + TypeScript** — 함수형 컴포넌트, 타입 명시
- **Vite 5** — 개발 서버/번들러 (`npm run dev`)
- **Tailwind CSS 3** — 설정 완료(색상 토큰 포함). 현재 화면은 프로토타입 충실도를 위해
  인라인 스타일 위주로 포팅됨. 신규 UI는 Tailwind 유틸리티 사용 권장.
- **@supabase/supabase-js** — 인증/DB/Storage. `src/lib/supabase.ts` + `src/services/*`
- 자동수집(n8n)·번역(Google/DeepL)은 **별도 서버 사이드**에서 처리하는 것을 전제(`.env` 참고)

---

## 4. 주요 폴더와 파일 설명

```
daejeon-global-guide/
├─ index.html                진입 HTML(폰트 로드), #root
├─ package.json              스크립트/의존성
├─ vite.config.ts            Vite 설정 (@ → src 별칭)
├─ tailwind.config.js        Tailwind + 색상 토큰
├─ .env.example              환경변수 템플릿 (.env 로 복사)
├─ README.md / CLAUDE.md / HANDOFF.md
└─ src/
   ├─ main.tsx               앱 부트스트랩 (LanguageProvider 로 래핑)
   ├─ App.tsx                라우팅 자리(현재 HomePage 렌더)
   ├─ index.css             전역 리셋 · 애니메이션 · 반응형 미디어쿼리 · hover
   ├─ pages/
   │  └─ HomePage.tsx        홈 조립 + 상담 모달 상태 관리
   ├─ components/
   │  ├─ icons/index.tsx     SVG 아이콘 세트(스트로크 아이콘 컴포넌트)
   │  ├─ layout/
   │  │  ├─ Header.tsx       헤더 + 모바일 햄버거 메뉴 + 언어 선택
   │  │  ├─ Footer.tsx       푸터(면책·출처)
   │  │  └─ MobileConsultBar.tsx  모바일 하단 고정 상담 버튼
   │  ├─ home/
   │  │  ├─ Hero.tsx         메인 비주얼 + 검색 + CTA
   │  │  ├─ CategoryStrip.tsx 5개 핵심 카테고리
   │  │  ├─ LatestNews.tsx   최신 뉴스 카드
   │  │  ├─ Weekend.tsx      이번 주말 추천 리스트
   │  │  ├─ HotspotMap.tsx   지도 플레이스홀더 + 핀
   │  │  ├─ LivingShortcuts.tsx 생활 정보 바로가기
   │  │  ├─ ConsultCard.tsx  비자·행정 상담 카드
   │  │  └─ Newsletter.tsx   뉴스레터 구독
   │  └─ consult/
   │     └─ ConsultModal.tsx 상담 신청 폼(검증 + 완료)
   ├─ context/
   │  └─ LanguageContext.tsx 언어 상태 · t(사전) · setLang(저장)
   ├─ i18n/
   │  ├─ index.ts            사전 묶음 + 언어 목록
   │  ├─ types.ts            Dict / LangCode 타입
   │  └─ locales/            ko · en · zh · ja · vi · uz
   ├─ data/
   │  └─ home.ts             홈 화면 구조 데이터(사전 키 참조)
   ├─ lib/
   │  └─ supabase.ts         Supabase 클라이언트(환경변수 미설정 시 null)
   ├─ services/
   │  ├─ auth.ts             회원가입/로그인/로그아웃/세션 (Supabase Auth)
   │  ├─ posts.ts            게시글 목록/상세/작성 (contents 테이블)
   │  ├─ storage.ts          이미지 업로드/삭제 (Supabase Storage)
   │  └─ consultations.ts    상담 신청 저장 (consultation_requests)
   └─ types/
      └─ index.ts            Post · Consultation · Profile 등 도메인 타입
```

---

## 5. 아직 구현되지 않은 기능

- ⛔ **Supabase 실제 연동** — 현재 `services/*` 는 클라이언트 호출 형태로 준비만 되어 있음.
  프로젝트 생성 + 테이블/RLS + `.env` 설정 필요 (아래 6번 참고)
- ⛔ **회원가입/로그인 UI** — 서비스(`auth.ts`)는 있으나 로그인 화면 미구현(관리자용 우선 권장)
- ⛔ **게시글 CRUD 화면** — 뉴스/행사/생활/비자 목록·상세 페이지, 작성 폼
- ⛔ **이미지 업로드 UI** — `storage.ts` 준비, 업로더 컴포넌트 미구현
- ⛔ **추가 페이지** — 대전 뉴스, 이번 주말, 맛집·카페, 대전 생활, 비자·행정, FAQ, 상담 문의
- ⛔ **관리자 페이지** — 대시보드, 콘텐츠 관리, 검수 대기, 수집 소스, 상담 관리, 사이트 설정
- ⛔ **자동수집(n8n)·번역 파이프라인** — 서버 사이드(이 저장소 범위 밖)
- ⛔ **검색 기능** — Hero 검색창 UI만 존재(결과 페이지/Full Text Search 미구현)
- ⛔ **지도 실연동** — 카카오/구글 Places (현재 플레이스홀더)
- ⛔ **라우팅·다국어 URL(`/ko`, `/en/news/...`)·SEO(hreflang/sitemap)**

---

## 6. 다음 개발 단계 (권장 순서)

1. **Supabase 프로젝트 생성** → `.env` 에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` 입력.
2. **DB 스키마 생성** — `types/index.ts` 및 원 기획서의 테이블(`contents`, `content_translations`,
   `events`, `places`, `consultation_requests`, `sources`, `ingestion_runs`, `site_settings`) 마이그레이션 작성.
   민감정보 테이블(`consultation_requests`)에 **RLS** 적용, 관리자만 접근.
3. **상담 폼 저장 연결** — `services/consultations.ts` 의 TODO 구현 후 `ConsultModal` 에서 호출.
4. **인증** — `services/auth.ts` 로 관리자 로그인 화면 구현(이메일/비밀번호).
5. **게시글·업로드** — `services/posts.ts` / `storage.ts` 구현, 목록/상세 페이지 + 업로더.
6. **라우팅 & 다국어 URL** — `react-router-dom` 추가, `/:lang/...` 구조 + hreflang/sitemap.
7. **추가 페이지 & 관리자** — 4번 섹션의 나머지 화면.
8. **자동수집/번역** — n8n 워크플로(새벽 2시 스케줄) + 번역 provider abstraction(서버).
9. **지도/검색/뉴스레터** 실연동.

각 서비스 파일 상단의 `// TODO(supabase)` 주석에 구현 지점을 표시해 두었습니다.

---

## 7. 실행 방법

```bash
npm install
cp .env.example .env      # Supabase 연동 시 값 입력
npm run dev               # http://localhost:5173
npm run build             # 프로덕션 빌드
npm run preview           # 빌드 미리보기
npm run typecheck         # 타입 체크
```

- Node.js 18+ 권장.
- **환경변수 없이도 UI는 정상 동작**합니다. Supabase 호출이 있는 기능만 콘솔 경고 후 무동작.
- 배포: 프론트엔드는 Vercel, DB/파일은 Supabase, 자동화는 n8n Cloud 를 권장(원 기획서 기준).
