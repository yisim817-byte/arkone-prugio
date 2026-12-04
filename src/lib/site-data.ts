export const SITE_NAME = "청라 아크원 푸르지오";
export const SITE_PHONE = "1833-3872";
export const SITE_PHONE_DIGITS = SITE_PHONE.replace(/\D/g, "");
export const SITE_TEL_HREF = `tel:${SITE_PHONE_DIGITS}`;
export const YOUTUBE_ID = "OPf_5C5WaJY";

export type NavChild = {
  krName: string;
  enName: string;
  to: string;
  disabled?: boolean;
  external?: boolean;
  children?: NavChild[];
};

export type NavItem = {
  krName: string;
  enName: string;
  to: string;
  disabled?: boolean;
  children: NavChild[];
};

export const APPLYHOME_URL = "https://www.applyhome.co.kr";

export const NAV: NavItem[] = [
  {
    krName: "사업안내",
    enName: "OVERVIEW",
    to: "/pages/overview",
    children: [
      { krName: "사업개요", enName: "Overview", to: "/pages/overview" },
      { krName: "입지환경", enName: "Location", to: "/pages/location" },
      { krName: "프리미엄", enName: "Premium", to: "/pages/premium" },
    ],
  },
  {
    krName: "청약안내",
    enName: "INFORMATION",
    to: "/pages/changeinfo",
    children: [
      { krName: "변경된 청약제도", enName: "Change", to: "/pages/changeinfo" },
      { krName: "특별공급", enName: "Special", to: "/pages/docspecial" },
      { krName: "일반공급", enName: "General", to: "/pages/docnormal" },
      { krName: "103㎡B 선착순 안내", enName: "103B", to: "/103b" },
    ],
  },
  {
    krName: "단지안내",
    enName: "COMPLEX",
    to: "/compare",
    children: [
      { krName: "아파트 vs 오피스텔 비교", enName: "Compare", to: "/compare" },
    ],
  },
  {
    krName: "아파트",
    enName: "APT",
    to: "/pages/plans",
    children: [
      {
        krName: "세대안내",
        enName: "Units",
        to: "/pages/plans",
        children: [{ krName: "평면정보", enName: "Plans", to: "/pages/plans" }],
      },
      {
        krName: "분양안내",
        enName: "Sales",
        to: "/pages/schedule",
        children: [
          { krName: "분양일정", enName: "Schedule", to: "/pages/schedule" },
          { krName: "공급내역", enName: "Supply", to: "/pages/plans#supply" },
          { krName: "모집공고", enName: "Notice", to: APPLYHOME_URL, external: true },
        ],
      },
    ],
  },
  {
    krName: "오피스텔",
    enName: "OT",
    to: "/pages/officetel",
    // 2026-12-03 PM: 기존 '오픈예정' 팝업 삭제. 상위 메뉴도 오피스텔 상세(평면·층별 공급금액·옵션)로 바로 간다.
    children: [{ krName: "공급금액·평면·옵션", enName: "Detail", to: "/pages/officetel" }],
  },
  {
    krName: "홍보센터",
    enName: "MEDIA",
    to: "/register",
    children: [
      { krName: "선착순 참여 고객등록", enName: "First Come", to: "/fcfs" },
      { krName: "사전고객등록", enName: "Register", to: "/register" },
      { krName: "방문예약", enName: "Visit", to: "/visit" },
      { krName: "견본주택 안내", enName: "MODEL HOUSE", to: "/event" },
      { krName: "오시는길", enName: "Contact", to: "/pages/contact" },
      { krName: "언론보도", enName: "News", to: "/board/news_list" },
      { krName: "홍보영상", enName: "Video", to: "/pages/video" },
    ],
  },
];

export const PAGE_META: Record<
  string,
  { en: string; kr: string; parentKr: string; parentEn: string }
> = {
  "/pages/overview": { en: "Overview", kr: "사업개요", parentKr: "사업안내", parentEn: "OVERVIEW" },
  "/pages/brand": { en: "History", kr: "히스토리", parentKr: "사업안내", parentEn: "OVERVIEW" },
  "/pages/contact": { en: "Contact", kr: "오시는길", parentKr: "홍보센터", parentEn: "MEDIA" },
  "/compare": { en: "Compare", kr: "아파트 vs 오피스텔 비교", parentKr: "단지안내", parentEn: "COMPLEX" },
  "/pages/schedule": {
    en: "INFORMATION",
    kr: "분양일정",
    parentKr: "아파트",
    parentEn: "APT",
  },
  "/pages/location": { en: "LOCATION", kr: "입지환경", parentKr: "사업안내", parentEn: "OVERVIEW" },
  "/pages/premium": { en: "PREMIUM", kr: "프리미엄", parentKr: "사업안내", parentEn: "OVERVIEW" },
  "/pages/changeinfo": {
    en: "INFORMATION",
    kr: "변경된 청약제도",
    parentKr: "청약안내",
    parentEn: "INFORMATION",
  },
  "/pages/docspecial": {
    en: "INFORMATION",
    kr: "특별공급 안내",
    parentKr: "청약안내",
    parentEn: "INFORMATION",
  },
  "/pages/docnormal": {
    en: "INFORMATION",
    kr: "일반공급 안내",
    parentKr: "청약안내",
    parentEn: "INFORMATION",
  },
  "/103b": { en: "INFORMATION", kr: "103㎡B 선착순 안내", parentKr: "청약안내", parentEn: "INFORMATION" },
  "/pages/officetel": { en: "OFFICETEL", kr: "공급금액·평면·옵션", parentKr: "오피스텔", parentEn: "OT" },
  "/board/news_list": { en: "NEWS", kr: "언론보도", parentKr: "홍보센터", parentEn: "MEDIA" },
  "/pages/video": { en: "MEDIA", kr: "홍보영상", parentKr: "홍보센터", parentEn: "MEDIA" },
  "/pages/plans": { en: "PLANS", kr: "평면정보", parentKr: "아파트", parentEn: "APT" },
  "/fcfs": { en: "FIRST COME", kr: "선착순 참여 고객등록", parentKr: "홍보센터", parentEn: "MEDIA" },
  "/register": { en: "REGISTER", kr: "사전고객등록", parentKr: "홍보센터", parentEn: "MEDIA" },
  "/visit": { en: "VISIT", kr: "방문예약", parentKr: "홍보센터", parentEn: "MEDIA" },
  "/event": { en: "MODEL HOUSE", kr: "견본주택 안내", parentKr: "홍보센터", parentEn: "MEDIA" },
};

function matchesPath(item: { to: string; children?: NavChild[] }, pathname: string): boolean {
  if (item.to === pathname) return true;
  return (item.children || []).some((child) => matchesPath(child, pathname));
}

export function navForPath(pathname: string) {
  return NAV.find((item) => matchesPath(item, pathname));
}
