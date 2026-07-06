/**
 * 카테고리 페이지별 Hero 이미지 설정.
 *
 * 이미지 파일 준비 규칙:
 *  - 사용허가가 확인된 이미지만 public/images/page-heroes/ 에 배치
 *  - 공공누리 1유형(CC0) 또는 이에 준하는 라이선스만 허용
 *  - 파일이 없으면 컴포넌트가 자동으로 headimage1.png → fallbackGradient 순으로 폴백
 *
 * 아직 준비되지 않은 이미지 파일 목록:
 *  - news-hero.webp   : 대전시청 또는 갑천 스카이라인
 *  - places-hero.webp : 한빛탑 / 엑스포과학공원 / 한밭수목원
 *  - living-hero.webp : 대전 대중교통 또는 생활가로 풍경
 *  - visa-hero.webp   : 외국인 주민 생활 또는 상담 장면 (정부기관 오인 금지)
 *  - faq-hero.webp    : 외국인 지원 서비스 이미지
 *  - contact-hero.webp: 대전 야경 또는 친근한 상담 장면
 *
 * 권장 크기: 1600×500px 이상, WebP 포맷
 */

export interface PageHeroData {
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
  fallbackGradient: string;
  overlayColor: string;
  sourceName?: string;
  sourceUrl?: string;
  copyrightType?: string;
}

export const PAGE_HEROES: Record<string, PageHeroData> = {
  news: {
    imageSrc: '/images/page-heroes/news-hero.webp',
    imageAlt: '대전시청과 도심 전경 · Daejeon City Hall',
    imagePosition: 'center 35%',
    fallbackGradient: 'linear-gradient(135deg,#0F2B5B 0%,#1E5FD8 100%)',
    overlayColor: 'rgba(15,43,91,0.75)',
  },
  places: {
    imageSrc: '/images/page-heroes/places-hero.webp',
    imageAlt: '한빛탑과 대전 엑스포시민광장 · Hanbit Tower, Daejeon',
    imagePosition: 'center 40%',
    fallbackGradient: 'linear-gradient(135deg,#0E7048 0%,#159A60 100%)',
    overlayColor: 'rgba(14,112,72,0.68)',
  },
  living: {
    imageSrc: '/images/page-heroes/living-hero.webp',
    imageAlt: '대전 일상과 생활 풍경 · Daily life in Daejeon',
    imagePosition: 'center',
    fallbackGradient: 'linear-gradient(135deg,#B86E00 0%,#D8931E 100%)',
    overlayColor: 'rgba(120,65,0,0.72)',
  },
  visa: {
    imageSrc: '/images/page-heroes/visa-hero.webp',
    imageAlt: '대전에서 생활하는 외국인 주민 · Foreign residents in Daejeon',
    imagePosition: 'center',
    fallbackGradient: 'linear-gradient(135deg,#0a1e40 0%,#0F2B5B 100%)',
    overlayColor: 'rgba(10,30,64,0.80)',
  },
  faq: {
    imageSrc: '/images/page-heroes/faq-hero.webp',
    imageAlt: '외국인 지원 서비스 안내 · Support services for foreigners',
    imagePosition: 'center',
    fallbackGradient: 'linear-gradient(135deg,#4C3678 0%,#7B5EA7 100%)',
    overlayColor: 'rgba(76,54,120,0.72)',
  },
  contact: {
    imageSrc: '/images/page-heroes/contact-hero.webp',
    imageAlt: '대전 야경과 상담 서비스 · Daejeon night view',
    imagePosition: 'center 60%',
    fallbackGradient: 'linear-gradient(135deg,#0F2B5B 0%,#159A60 100%)',
    overlayColor: 'rgba(15,43,91,0.72)',
  },
};
