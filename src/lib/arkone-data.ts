/* arkone-prugio.site 첫 화면 숫자. 아파트는 입주자모집공고(2026.10.22), 오피스텔은 분양광고(2026.11.20 · public/ot/ot-data.json),
   상업시설은 면적 · 가격표(2026.12.02 · public/cm/cm-data.json) 기준이다. */
export type ProductId = "apt" | "officetel" | "commercial";

export type Kind = {
  id: string;
  name: string;
  size: string;
  price: string;
  note: string;
  img: string;
  w: number;
  h: number;
  cap: string;
  film?: { id: string; poster: string; label: string };
  photos?: { f: string; cap: string; w: number; h: number }[];
};

const P = "/arkone-home";
const apt = (id: string, line: string, units: number, area: string, price: string, ext: string, w: number, h: number): Kind => ({
  id,
  name: `${id.slice(0, -1)}㎡${id.slice(-1)}`,
  size: `${units}세대 · 전용 ${area}㎡ · ${line}`,
  price,
  note: `층 · 호별로 다릅니다. 발코니 확장비 ${ext}원 별도.`,
  img: `${P}/plan-${id.toLowerCase()}.webp`,
  w,
  h,
  cap: `${id.slice(0, -1)}㎡${id.slice(-1)} 발코니 확장형 평면. 안내용 그림으로 실제와 다를 수 있습니다.`,
});

const APT: Kind[] = [
  apt("84A", "3 · 5호", 248, "84.94", "8억 3,780만~9억 2,070만원", "5,806,000", 992, 653),
  apt("84B", "4호", 124, "84.92", "8억 5,880만~9억 50만원", "7,174,000", 822, 800),
  apt("84C", "6호", 124, "84.86", "8억 4,200만~9억 880만원", "9,158,000", 1400, 844),
  apt("84D", "7호", 124, "84.95", "8억 4,720만~9억 520만원", "8,368,000", 992, 815),
  apt("103A", "2호", 124, "103.85", "11억 1,680만~11억 7,100만원", "8,854,000", 1400, 776),
  {
    ...apt("103B", "1호", 124, "103.99", "10억 8,880만~11억 6,340만원", "12,329,000", 1115, 843),
    film: { id: "-kH0Mg52mz0", poster: `${P}/film-103b.webp`, label: "103㎡B 3D로 둘러보기" },
  },
];

const ot = (id: string, units: number, area: string, price: string, w: number, h: number, photos?: [string, number, number][]): Kind => ({
  id,
  name: `${id.slice(0, 3)}㎡${id.slice(3)}`,
  size: `${units}실 · 전용 ${area}㎡`,
  price,
  note: "동 · 층 · 호별로 다릅니다. 부가세 포함, 옵션 별도.",
  img: `/ot/plans/ot-${id.toLowerCase()}-option.webp`,
  w,
  h,
  cap: `${id} 옵션 선택형 평면. 견본주택 안내 화면을 보정한 참고용으로 실제와 다를 수 있습니다.`,
  photos: photos?.map(([cap, pw, ph], i) => ({ f: `/ot/photos/ot-${id.toLowerCase()}-${i + 1}.webp`, cap, w: pw, h: ph })),
});

const OT: Kind[] = [
  ot("105OA", 141, "105.85", "7억 7,140만~9억 8,890만원", 968, 632),
  ot("105OB", 141, "106.00", "7억 9,140만~10억 4,060만원", 960, 632, [["주방 · 거실", 1600, 1200], ["침실1", 1200, 1600], ["드레스룸", 1200, 1600]]),
  ot("105OC", 94, "106.00", "7억 7,400만~9억 9,230만원", 857, 663),
  ot("105OD", 47, "105.99", "8억 1,400만~10억 4,350만원", 856, 668, [["거실", 1600, 1200], ["주방", 1600, 1200], ["침실1", 1200, 1600]]),
  ot("121OA", 141, "122.00", "9억 6,480만~12억 3,690만원", 886, 593, [["주방 · 거실", 1600, 1200], ["침실1", 1600, 1200], ["드레스룸", 1200, 1600]]),
  ot("121OB", 141, "121.98", "9억 2,280만~12억 690만원", 912, 664),
  ot("136OA", 141, "136.84", "10억 9,590만~14억 500만원", 912, 620),
  ot("136OB", 141, "136.98", "10억 8,600만~13억 9,220만원", 1004, 630, [["주방 · 거실", 1600, 1200], ["거실", 1600, 1200], ["침실1", 1600, 1200]]),
];

const cm = (id: string, name: string, size: string, price: string, img: string, h: number): Kind => ({
  id,
  name,
  size,
  price,
  note: "점포별 부가세 포함 합계입니다. 면적 · 가격표 2026.12.02 기준.",
  img: `/cm/img/${img}.webp`,
  w: 1400,
  h,
  cap: `${name} 점포 배치도(CG). 실제와 다를 수 있습니다.`,
});

const CM: Kind[] = [
  cm("M5-1", "아크원 1층", "18개 점포 · 전용 32.41~84.06㎡", "3억 2,200만~6억 6,600만원", "m5-1f", 1026),
  cm("M5-2", "아크원 2층", "25개 점포 · 전용 25.73~96.58㎡", "1억 200만~2억 8,500만원", "m5-2f", 1026),
  cm("B1-1", "피크원 1층", "29개 점포 · 전용 33.76~63.84㎡", "3억 1,600만~5억 6,000만원", "b1-1f", 1029),
  cm("B1-2", "피크원 2층", "24개 점포 · 전용 32.89~75.29㎡", "1억 4,400만~2억 8,500만원", "b1-2f", 1029),
];

export type Product = {
  id: ProductId;
  tab: string;
  interest: string;
  from: string;
  sub: string;
  pay: [string, string][];
  terms: string;
  more: [string, string];
  kinds: Kind[];
  first: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "apt", tab: "아파트", interest: "아파트", from: "8억 3,780만원부터", sub: "84㎡ · 103㎡ · 868세대",
    pay: [["계약금", "5%"], ["중도금 이자후불제", "60%"], ["잔금", "35%"]],
    terms: "분양가상한제 적용. 이자후불제는 대신 낸 이자를 입주할 때 납부합니다. 입주자모집공고(2026.10.22) 기준.",
    more: ["타입별 평면 · 옵션 자세히", "/pages/plans"], kinds: APT, first: "103B",
  },
  {
    id: "officetel", tab: "오피스텔", interest: "오피스텔", from: "7억 7,140만원부터", sub: "105 · 121 · 136㎡ · 987실",
    pay: [["계약금", "5%"], ["중도금", "60%"], ["잔금", "35%"]],
    terms: "청약통장 없이 계약합니다. 중도금은 무이자 조건 융자알선 예정이며 금융권 사정에 따라 바뀔 수 있습니다. 전매제한은 적용되지 않으나 사용승인 전 2명 이상에게 전매할 수 없습니다. 분양광고(2026.11.20) 기준.",
    more: ["층별 공급금액 · 옵션 자세히", "/pages/officetel"], kinds: OT, first: "105OB",
  },
  {
    id: "commercial", tab: "상업시설", interest: "상가", from: "1억 200만원부터", sub: "아크원 43 · 피크원 53개 점포",
    pay: [],
    terms: "분양받을 수 있는 점포와 납부 조건은 모델하우스 방문 상담 때 안내합니다. 업종 계획은 확정되지 않았습니다.",
    more: ["점포별 면적 · 분양가 자세히", "/pages/commercial"], kinds: CM, first: "M5-1",
  },
];

export const productOf = (v: string | null | undefined): Product | undefined => PRODUCTS.find((p) => p.id === v);
