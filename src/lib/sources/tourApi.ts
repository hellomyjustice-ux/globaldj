/** TourAPI (한국관광공사 KorService2) 응답 타입 및 변환 함수 */

export interface TourApiFestivalItem {
  contentid: string;
  contenttypeid: string;
  title: string;
  addr1?: string;
  addr2?: string;
  firstimage?: string;
  firstimage2?: string;
  mapx?: string;
  mapy?: string;
  tel?: string;
  eventstartdate: string;  // YYYYMMDD
  eventenddate: string;
  cpyrhtDivCd?: string;   // 저작권 유형 (A1=공공누리1, A2=공공누리2, A3=공공누리3, A4=공공누리4)
}

export interface TourApiResponse {
  response: {
    header: { resultCode: string; resultMsg: string };
    body: {
      items: { item: TourApiFestivalItem | TourApiFestivalItem[] } | '';
      numOfRows: number;
      pageNo: number;
      totalCount: number;
    };
  };
}

/** YYYYMMDD → YYYY-MM-DD */
function toDate(s: string): string {
  return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`;
}

/** TourAPI 응답 item → DB 삽입용 객체 */
export function mapToEventPayload(item: TourApiFestivalItem) {
  const imageStatus =
    item.firstimage
      ? (item.cpyrhtDivCd ? 'review_required' : 'review_required')
      : 'fallback';

  return {
    external_id: `tourapi_${item.contentid}`,
    source: 'tourapi' as const,
    title: item.title,
    event_start_date: toDate(item.eventstartdate),
    event_end_date: toDate(item.eventenddate),
    addr1: item.addr1 ?? null,
    addr2: item.addr2 ?? null,
    map_x: item.mapx ? parseFloat(item.mapx) : null,
    map_y: item.mapy ? parseFloat(item.mapy) : null,
    tel: item.tel ?? null,
    first_image: item.firstimage ?? null,
    first_image2: item.firstimage2 ?? null,
    cpyrht_div_cd: item.cpyrhtDivCd ?? null,
    image_status: imageStatus,
    is_active: true,
  };
}

/** 공공누리 유형 확인: A1(1유형)만 자유 사용, A2-A4는 검토 필요 */
export function isImageUsable(cpyrhtDivCd?: string): boolean {
  return cpyrhtDivCd === 'A1';
}
