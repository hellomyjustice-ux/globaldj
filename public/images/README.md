# public/images

교체 가능한 플레이스홀더 에셋 폴더입니다.

- `hero-placeholder.svg` — 메인 비주얼 배경(대전 스카이라인 자리표시).
- 실제 서비스에서는 저작권이 확인된 사진으로 교체하세요.
- 뉴스/행사 카드의 썸네일은 현재 CSS 그라데이션 + 라벨로 표시됩니다
  (`src/data/home.ts` 의 `gradient` / `placeholder`). 실제 이미지 URL 로 대체하려면
  각 아이템에 `imageUrl` 을 추가하고 카드 컴포넌트에서 `<img>` 로 렌더링하세요.

이미지는 Supabase Storage(`src/services/storage.ts`)에 업로드해 URL 로 참조하는 것을 권장합니다.
