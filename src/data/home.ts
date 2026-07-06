import type { LangCode } from '../i18n';

/**
 * 홈 화면 구조 데이터.
 * 표시 텍스트는 사전 키(t 의 키 이름)만 담고, 실제 문자열은 i18n 에서 가져옵니다.
 * 실제 서비스에서는 이 데이터를 services/posts.ts 의 응답으로 대체하세요.
 */

export interface CategoryItem {
  titleKey: string; // 영문 라벨 (Local News 등) — 언어 무관 고정
  subKey: string;
  descKey: string;
  color: string;
  bg: string;
  icon: 'news' | 'calendar' | 'utensils' | 'lightbulb' | 'idcard';
  href?: string; // 외부 링크 (없으면 '#')
}

export const categories: CategoryItem[] = [
  {
    titleKey: 'cat1_t',
    subKey: 'cat1_s',
    descKey: 'cat1_d',
    color: '#1E5FD8',
    bg: 'rgba(30,95,216,.10)',
    icon: 'news',
    href: 'https://www.daejeon.go.kr/drh/board/boardNormalList.do?boardId=normal_0189&menuSeq=1632',
  },
  { titleKey: 'cat2_t', subKey: 'cat2_s', descKey: 'cat2_d', color: '#159A60', bg: 'rgba(21,154,96,.12)', icon: 'calendar', href: '/places' },
  { titleKey: 'cat3_t', subKey: 'cat3_s', descKey: 'cat3_d', color: '#E8833A', bg: 'rgba(232,131,58,.14)', icon: 'utensils', href: '/places?tab=food' },
  { titleKey: 'cat4_t', subKey: 'cat4_s', descKey: 'cat4_d', color: '#D8931E', bg: 'rgba(224,168,46,.16)', icon: 'lightbulb', href: '/living' },
  { titleKey: 'cat5_t', subKey: 'cat5_s', descKey: 'cat5_d', color: '#0F2B5B', bg: 'rgba(15,43,91,.10)', icon: 'idcard', href: '/visa' },
];

export interface NewsItem {
  catKey: string;
  titleKey: string;
  date: string;
  placeholder: string;
  gradient: string;
}

export const newsItems: NewsItem[] = [
  { catKey: 'news1_cat', titleKey: 'news1_t', date: '2024.05.16', placeholder: 'city skyline', gradient: 'linear-gradient(135deg,#cddcf0,#e8eff7)' },
  { catKey: 'news2_cat', titleKey: 'news2_t', date: '2024.05.14', placeholder: 'tram', gradient: 'linear-gradient(135deg,#d3e6dc,#eaf3ee)' },
  { catKey: 'news3_cat', titleKey: 'news3_t', date: '2024.05.10', placeholder: 'night festival', gradient: 'linear-gradient(135deg,#d9d3ee,#efeaf7)' },
];

export interface WeekendItem {
  titleKey: string;
  tagKey: string;
  placeholder: string;
  gradient: string;
}

export interface WeekendItemExtended extends WeekendItem {
  emoji: string;
  color: string;
}

export const weekendItems: WeekendItemExtended[] = [
  { titleKey: 'wk1_t', tagKey: 'wk1_tag', placeholder: 'trail', gradient: 'linear-gradient(135deg,#cfe0d6,#e9f2ec)', emoji: '🌿', color: '#159A60' },
  { titleKey: 'wk2_t', tagKey: 'wk2_tag', placeholder: 'lake', gradient: 'linear-gradient(135deg,#cddcf0,#e8eff7)', emoji: '🚗', color: '#1E5FD8' },
  { titleKey: 'wk3_t', tagKey: 'wk3_tag', placeholder: 'museum', gradient: 'linear-gradient(135deg,#e2dcef,#f0ecf8)', emoji: '🔬', color: '#7B5EA7' },
  { titleKey: 'wk4_t', tagKey: 'wk4_tag', placeholder: 'night', gradient: 'linear-gradient(135deg,#1a2744,#2d4a8a)', emoji: '🌉', color: '#E8833A' },
];

export interface MapPin {
  labelKey: string;
  top: string;
  left: string;
}

export const mapPins: MapPin[] = [
  { labelKey: 'pin1', top: '30%', left: '20%' },
  { labelKey: 'pin2', top: '24%', left: '68%' },
  { labelKey: 'pin3', top: '56%', left: '46%' },
  { labelKey: 'pin4', top: '76%', left: '26%' },
  { labelKey: 'pin5', top: '70%', left: '74%' },
];

export interface LivingShortcut {
  labelKey: string;
  color: string;
  bg: string;
  icon: 'bus' | 'trash' | 'cross' | 'building';
}

export const livingShortcuts: LivingShortcut[] = [
  { labelKey: 'living1', color: '#1E5FD8', bg: 'rgba(30,95,216,.10)', icon: 'bus' },
  { labelKey: 'living2', color: '#159A60', bg: 'rgba(21,154,96,.12)', icon: 'trash' },
  { labelKey: 'living3', color: '#E8443B', bg: 'rgba(232,68,59,.12)', icon: 'cross' },
  { labelKey: 'living4', color: '#0F2B5B', bg: 'rgba(15,43,91,.10)', icon: 'building' },
];

export interface ConsultService {
  labelKey: string;
  icon: 'filetext' | 'idcard' | 'users' | 'message';
}

export const consultServices: ConsultService[] = [
  { labelKey: 'consult_s1', icon: 'filetext' },
  { labelKey: 'consult_s2', icon: 'idcard' },
  { labelKey: 'consult_s3', icon: 'users' },
  { labelKey: 'consult_s4', icon: 'message' },
];

/** 상담 종류 select 옵션 (value 는 DB 저장값) */
export const consultTypes: { value: string; labelKey: string }[] = [
  { value: 'reg', labelKey: 't_reg' },
  { value: 'ext', labelKey: 't_ext' },
  { value: 'change', labelKey: 't_change' },
  { value: 'invite', labelKey: 't_invite' },
  { value: 'nat', labelKey: 't_nat' },
  { value: 'biz', labelKey: 't_biz' },
  { value: 'etc', labelKey: 't_etc' },
];

/** 상담 폼 선호 언어 옵션 */
export const prefLangOptions: { value: LangCode; label: string }[] = [
  { value: 'ko', label: '한국어' },
  { value: 'en', label: 'English' },
  { value: 'zh', label: '中文' },
  { value: 'ja', label: '日本語' },
  { value: 'vi', label: 'Tiếng Việt' },
  { value: 'uz', label: 'Oʻzbek' },
];

/** 사이트 연락처 */
export const siteContact = {
  phone: '010-3983-6007',
  email: 'msc2006@naver.com',
};
