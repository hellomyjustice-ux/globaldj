/**
 * 대전 생활정보 공식 외부 리소스.
 * 모든 URL은 최초 등록 시 직접 접속하여 유효함을 확인한 것입니다.
 * last_checked_at 필드를 통해 주기적으로 검증합니다.
 *
 * 링크 변경 시: officialUrl 또는 additionalLinks[].url 만 수정하면 됩니다.
 * (컴포넌트에 URL이 하드코딩되지 않음)
 */

export type ResourceTab = 'transport' | 'housing' | 'medical' | 'support' | 'emergency';

export interface ExternalLink {
  labelKo: string;
  labelEn: string;
  url: string;
}

export interface LivingResource {
  slug: string;
  tab: ResourceTab;
  emoji: string;
  titleKo: string;
  titleEn: string;
  descKo: string;
  descEn: string;
  officialUrl: string;
  officialName: string;
  officialLangs: string[];
  additionalLinks?: ExternalLink[];
  phone?: string;
  phones?: { labelKo: string; labelEn: string; number: string }[];
  hasDistrictSelector?: boolean;
  color: string;
  bg: string;
  displayOrder: number;
  lastCheckedAt: string;
  lastCheckStatus: 'active' | 'review_required' | 'broken' | 'redirected';
}

export const LIVING_RESOURCES: LivingResource[] = [
  // ── 교통 ─────────────────────────────────────────────────────────
  {
    slug: 'city-bus',
    tab: 'transport',
    emoji: '🚌',
    titleKo: '시내버스',
    titleEn: 'City Bus',
    descKo: '대전 시내버스는 교통카드(T-money·캐시비)로 이용하며 환승 할인이 적용됩니다. 카카오맵·네이버 지도에서 실시간 버스 정보를 확인할 수 있습니다.',
    descEn: 'Daejeon city buses accept transportation cards (T-money, Cashbee) with transfer discounts. Real-time bus information is available on KakaoMap and Naver Map.',
    officialUrl: 'https://www.livingindaejeon.or.kr/english/citybus',
    officialName: 'Living in Daejeon — City Bus',
    officialLangs: ['en'],
    color: '#1E5FD8',
    bg: 'rgba(30,95,216,.08)',
    displayOrder: 1,
    lastCheckedAt: '2026-07-03',
    lastCheckStatus: 'active',
  },
  {
    slug: 'traffic-card',
    tab: 'transport',
    emoji: '💳',
    titleKo: '교통카드',
    titleEn: 'Transportation Card',
    descKo: 'T-money 또는 캐시비 카드를 지하철역·편의점에서 구매 및 충전할 수 있습니다. 외국인도 즉시 구매 가능합니다.',
    descEn: 'T-money or Cashbee cards can be purchased and recharged at subway stations and convenience stores. Available immediately without ID.',
    officialUrl: 'https://www.livingindaejeon.or.kr/english/trasportationcard',
    officialName: 'Living in Daejeon — Traffic Card',
    officialLangs: ['en'],
    color: '#D8931E',
    bg: 'rgba(216,147,30,.10)',
    displayOrder: 2,
    lastCheckedAt: '2026-07-03',
    lastCheckStatus: 'active',
  },
  {
    slug: 'subway',
    tab: 'transport',
    emoji: '🚇',
    titleKo: '도시철도(지하철)',
    titleEn: 'Subway / Metro',
    descKo: '도시철도 1호선이 판암~반석 구간 22개 역을 운행합니다. 교통카드 또는 1회용 토큰을 이용하세요.',
    descEn: 'Daejeon Metro Line 1 connects Panam to Banseok with 22 stations. Use a transportation card or single-use token.',
    officialUrl: 'https://www.livingindaejeon.or.kr/english/subway',
    officialName: 'Living in Daejeon — Subway',
    officialLangs: ['en'],
    additionalLinks: [
      { labelKo: '대전도시철도 공식 사이트', labelEn: 'Daejeon Metro Official', url: 'https://www.djtc.kr/eng/' },
    ],
    color: '#0F2B5B',
    bg: 'rgba(15,43,91,.08)',
    displayOrder: 3,
    lastCheckedAt: '2026-07-03',
    lastCheckStatus: 'active',
  },
  // ── 주거·생활 ───────────────────────────────────────────────────
  {
    slug: 'housing',
    tab: 'housing',
    emoji: '🏠',
    titleKo: '집 구하기',
    titleEn: 'House Hunting',
    descKo: '네이버 부동산·직방·다방 앱으로 전세·월세 매물을 검색할 수 있습니다. 공인중개사와 계약 시 등기부등본을 반드시 확인하세요.',
    descEn: 'Search for jeonse or monthly rent through Naver Real Estate, Zigbang, or Dabang. Always check the registry document (등기부등본) before signing.',
    officialUrl: 'https://www.livingindaejeon.or.kr/english/house',
    officialName: 'Living in Daejeon — House Hunting',
    officialLangs: ['en'],
    color: '#E8833A',
    bg: 'rgba(232,131,58,.10)',
    displayOrder: 4,
    lastCheckedAt: '2026-07-03',
    lastCheckStatus: 'active',
  },
  {
    slug: 'utilities',
    tab: 'housing',
    emoji: '💡',
    titleKo: '전기·가스·수도',
    titleEn: 'Electricity, Gas & Water',
    descKo: '이사 후 한국전력(전기), 도시가스, 수도사업소에 명의 변경을 신청해야 합니다. 대부분 전화 또는 온라인으로 처리 가능합니다.',
    descEn: 'After moving in, update your account with KEPCO (electricity), city gas company, and waterworks. Most can be done by phone or online.',
    officialUrl: 'https://www.livingindaejeon.or.kr/english/eletricitygaswater',
    officialName: 'Living in Daejeon — Electricity, Gas & Water',
    officialLangs: ['en'],
    color: '#D8931E',
    bg: 'rgba(216,147,30,.10)',
    displayOrder: 5,
    lastCheckedAt: '2026-07-03',
    lastCheckStatus: 'active',
  },
  {
    slug: 'telecommunication',
    tab: 'housing',
    emoji: '📱',
    titleKo: '휴대전화·인터넷',
    titleEn: 'Mobile & Internet',
    descKo: 'SK텔레콤·KT·LG U+ 통신사에서 유심(USIM)을 구매하거나 가입할 수 있습니다. 외국인등록증 또는 여권이 필요합니다.',
    descEn: 'Get a SIM card or plan from SK Telecom, KT, or LG U+. You need a foreigner registration card or passport.',
    officialUrl: 'https://www.livingindaejeon.or.kr/english/communicationservice',
    officialName: 'Living in Daejeon — Telecommunication',
    officialLangs: ['en'],
    color: '#7B5EA7',
    bg: 'rgba(123,94,167,.10)',
    displayOrder: 6,
    lastCheckedAt: '2026-07-03',
    lastCheckStatus: 'active',
  },
  {
    slug: 'waste-recycling',
    tab: 'housing',
    emoji: '♻️',
    titleKo: '쓰레기 분리배출',
    titleEn: 'Waste Separation & Recycling',
    descKo: '일반쓰레기는 종량제 봉투에, 재활용품은 분리수거함에, 음식물은 전용 봉투 또는 RFID 수거함에 배출합니다. 배출일과 방법은 거주 구(區)마다 다를 수 있습니다.',
    descEn: 'Regular waste goes in pay-per-bag plastic bags, recyclables in designated bins, and food waste in special bags or RFID bins. Pickup schedules vary by district.',
    officialUrl: 'https://www.livingindaejeon.or.kr/english/recycling',
    officialName: 'Living in Daejeon — Waste Recycling',
    officialLangs: ['en'],
    hasDistrictSelector: true,
    color: '#159A60',
    bg: 'rgba(21,154,96,.10)',
    displayOrder: 7,
    lastCheckedAt: '2026-07-03',
    lastCheckStatus: 'active',
  },
  {
    slug: 'banking',
    tab: 'housing',
    emoji: '🏦',
    titleKo: '은행 이용',
    titleEn: 'Banking',
    descKo: '외국인등록증과 여권을 지참하여 은행 창구를 방문하면 계좌를 개설할 수 있습니다. 하나은행·우리은행 등 일부 은행은 영어 서비스를 제공합니다.',
    descEn: 'Bring your foreigner registration card and passport to open a bank account. Some banks (Hana, Woori, etc.) offer English service.',
    officialUrl: 'https://www.livingindaejeon.or.kr/english/banking',
    officialName: 'Living in Daejeon — Banking',
    officialLangs: ['en'],
    color: '#1E5FD8',
    bg: 'rgba(30,95,216,.08)',
    displayOrder: 8,
    lastCheckedAt: '2026-07-03',
    lastCheckStatus: 'active',
  },
  // ── 의료 ─────────────────────────────────────────────────────────
  {
    slug: 'medical',
    tab: 'medical',
    emoji: '🏥',
    titleKo: '병원·의료서비스',
    titleEn: 'Medical Services',
    descKo: '충남대병원·을지대병원 등 대형 병원에 외국어 통역 서비스가 있습니다. 외국인주민지원센터에서 외국어 가능 의원 목록을 안내받을 수 있습니다.',
    descEn: 'Major hospitals like Chungnam National and Eulji University Hospital offer foreign language assistance. The Daejeon Global Center can refer you to English-speaking clinics.',
    officialUrl: 'https://www.livingindaejeon.or.kr/english/medicalservice',
    officialName: 'Living in Daejeon — Medical Service',
    officialLangs: ['en'],
    additionalLinks: [
      { labelKo: '응급의료 기관 찾기 (E-GEN)', labelEn: 'Emergency Medical Institutions (E-GEN)', url: 'https://www.e-gen.or.kr/english/main.do' },
    ],
    color: '#E8443B',
    bg: 'rgba(232,68,59,.08)',
    displayOrder: 9,
    lastCheckedAt: '2026-07-03',
    lastCheckStatus: 'active',
  },
  // ── 지원 ─────────────────────────────────────────────────────────
  {
    slug: 'foreigner-support',
    tab: 'support',
    emoji: '🤝',
    titleKo: '외국인 지원기관',
    titleEn: 'Support for Foreigners',
    descKo: '대전외국인주민 통합지원센터에서 통번역, 생활 정보, 법률·의료 상담 등 종합 지원 서비스를 제공합니다.',
    descEn: 'Daejeon Global Center offers translation, legal/medical consultation, and general support services for foreign residents.',
    officialUrl: 'https://www.livingindaejeon.or.kr/english/assistanceorganization',
    officialName: 'Living in Daejeon — Support Institutions',
    officialLangs: ['en'],
    additionalLinks: [
      { labelKo: '대전외국인주민 통합지원센터', labelEn: 'Daejeon Global Center', url: 'https://www.dic.or.kr/en/main/' },
    ],
    color: '#159A60',
    bg: 'rgba(21,154,96,.10)',
    displayOrder: 10,
    lastCheckedAt: '2026-07-03',
    lastCheckStatus: 'active',
  },
  {
    slug: 'government-offices',
    tab: 'support',
    emoji: '🏛️',
    titleKo: '행정기관 찾기',
    titleEn: 'Government Offices',
    descKo: '대전출입국·외국인사무소(비자·체류), 주민센터(전입신고), 구청(각종 민원) 등 행정기관 안내입니다.',
    descEn: 'Find Daejeon Immigration Office (visa, stay), community centers (residency registration), and district offices for various civil services.',
    officialUrl: 'https://www.livingindaejeon.or.kr/english/administrativeagencies',
    officialName: 'Living in Daejeon — Government Institutions',
    officialLangs: ['en'],
    color: '#0F2B5B',
    bg: 'rgba(15,43,91,.08)',
    displayOrder: 11,
    lastCheckedAt: '2026-07-03',
    lastCheckStatus: 'active',
  },
  {
    slug: 'useful-contacts',
    tab: 'support',
    emoji: '📞',
    titleKo: '유용한 전화번호',
    titleEn: 'Useful Phone Numbers',
    descKo: '긴급전화(112·119)와 외국인종합안내센터(1345)를 포함한 주요 전화번호 목록입니다. 클릭하면 바로 전화 연결됩니다.',
    descEn: 'Key phone numbers including emergency services (112, 119) and the Foreigner Helpline (1345). Click to call directly.',
    officialUrl: 'https://www.livingindaejeon.or.kr/english/contacts',
    officialName: 'Living in Daejeon — Useful Contacts',
    officialLangs: ['en'],
    phones: [
      { labelKo: '경찰', labelEn: 'Police', number: '112' },
      { labelKo: '소방·구급', labelEn: 'Fire & Ambulance', number: '119' },
      { labelKo: '외국인종합안내센터', labelEn: 'Foreigner Helpline', number: '1345' },
    ],
    color: '#E8443B',
    bg: 'rgba(232,68,59,.08)',
    displayOrder: 12,
    lastCheckedAt: '2026-07-03',
    lastCheckStatus: 'active',
  },
  {
    slug: 'korean-education',
    tab: 'support',
    emoji: '🇰🇷',
    titleKo: '한국어 교육',
    titleEn: 'Korean Language Education',
    descKo: '외국인주민지원센터, 다문화가족지원센터, 대전평생교육진흥원 등에서 무료 또는 저렴한 한국어 강좌를 제공합니다.',
    descEn: 'Free or low-cost Korean language courses are offered at the Global Center, Multicultural Family Support Center, and Daejeon Lifelong Education Institute.',
    officialUrl: 'https://www.livingindaejeon.or.kr/english/koreaneducation',
    officialName: 'Living in Daejeon — Korean Education',
    officialLangs: ['en'],
    color: '#1E5FD8',
    bg: 'rgba(30,95,216,.08)',
    displayOrder: 13,
    lastCheckedAt: '2026-07-03',
    lastCheckStatus: 'active',
  },
  {
    slug: 'employment',
    tab: 'support',
    emoji: '💼',
    titleKo: '취업 정보',
    titleEn: 'Employment',
    descKo: '외국인이 합법적으로 취업할 수 있는 체류자격과 취업 지원 정보를 안내합니다. 고용24에서 구인 공고를 검색할 수 있습니다.',
    descEn: 'Information on work permits for foreigners and employment support. Search for job listings on Work24 (Goyong24).',
    officialUrl: 'https://www.livingindaejeon.or.kr/english/employment1',
    officialName: 'Living in Daejeon — Employment',
    officialLangs: ['en'],
    additionalLinks: [
      { labelKo: '고용24에서 일자리 찾기', labelEn: 'Find Jobs on Work24', url: 'https://www.work24.go.kr/' },
    ],
    color: '#D8931E',
    bg: 'rgba(216,147,30,.10)',
    displayOrder: 14,
    lastCheckedAt: '2026-07-03',
    lastCheckStatus: 'active',
  },
  {
    slug: 'family-childcare',
    tab: 'support',
    emoji: '👨‍👩‍👧',
    titleKo: '임신·육아·교육',
    titleEn: 'Pregnancy, Childcare & Education',
    descKo: '외국인 자녀도 초·중학교 의무교육을 받을 권리가 있습니다. 다문화가족지원센터와 다누리포털에서 임신·육아 지원 정보를 확인하세요.',
    descEn: 'Foreign children have the right to compulsory elementary and middle school education. Check the Multicultural Family Support Center or Danuri Portal for childcare support.',
    officialUrl: 'https://www.livingindaejeon.or.kr/english/infantcaring',
    officialName: 'Living in Daejeon — Childcare & Education',
    officialLangs: ['en'],
    additionalLinks: [
      { labelKo: '다누리 다문화가족지원포털', labelEn: 'Danuri Multicultural Family Portal', url: 'https://www.liveinkorea.kr/USA/index.do' },
    ],
    color: '#7B5EA7',
    bg: 'rgba(123,94,167,.10)',
    displayOrder: 15,
    lastCheckedAt: '2026-07-03',
    lastCheckStatus: 'active',
  },
  // ── 긴급 ─────────────────────────────────────────────────────────
  {
    slug: 'emergency-public-services',
    tab: 'emergency',
    emoji: '🚨',
    titleKo: '경찰·소방·긴급상황',
    titleEn: 'Police, Fire & Emergencies',
    descKo: '112(경찰), 119(소방·구급), 1345(외국인종합안내센터)는 24시간 운영됩니다. 외국어 통역 서비스가 연결됩니다.',
    descEn: '112 (Police), 119 (Fire & Ambulance), 1345 (Foreigner Helpline) operate 24/7 with foreign language interpretation available.',
    officialUrl: 'https://www.livingindaejeon.or.kr/english/publicfacilities',
    officialName: 'Living in Daejeon — Public Facilities',
    officialLangs: ['en'],
    phones: [
      { labelKo: '경찰 신고', labelEn: 'Police', number: '112' },
      { labelKo: '소방·구급 신고', labelEn: 'Fire & Ambulance', number: '119' },
      { labelKo: '외국인종합안내센터', labelEn: 'Foreigner Helpline', number: '1345' },
      { labelKo: '정신건강 위기상담 (영어)', labelEn: 'Mental Health Crisis (EN)', number: '1577-0199' },
    ],
    color: '#E8443B',
    bg: 'rgba(232,68,59,.08)',
    displayOrder: 16,
    lastCheckedAt: '2026-07-03',
    lastCheckStatus: 'active',
  },
];

export const RESOURCE_BY_SLUG = Object.fromEntries(
  LIVING_RESOURCES.map((r) => [r.slug, r]),
) as Record<string, LivingResource>;

export const RESOURCES_BY_TAB = LIVING_RESOURCES.reduce<Record<ResourceTab, LivingResource[]>>(
  (acc, r) => {
    if (!acc[r.tab]) acc[r.tab] = [];
    acc[r.tab].push(r);
    return acc;
  },
  {} as Record<ResourceTab, LivingResource[]>,
);

export const DAEJEON_DISTRICTS = ['동구', '중구', '서구', '유성구', '대덕구'] as const;
export type DaejeonDistrict = (typeof DAEJEON_DISTRICTS)[number];
