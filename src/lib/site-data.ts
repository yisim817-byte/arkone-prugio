import { isArkoneEnHost } from "@/lib/seo-host";
import { VR_READY } from "@/lib/vr";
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
    to: "#popup_soon_officetel",
    children: [],
  },
  {
    krName: "홍보센터",
    enName: "MEDIA",
    to: "/register",
    children: [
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
  "/board/news_list": { en: "NEWS", kr: "언론보도", parentKr: "홍보센터", parentEn: "MEDIA" },
  "/pages/video": { en: "MEDIA", kr: "홍보영상", parentKr: "홍보센터", parentEn: "MEDIA" },
  "/pages/plans": { en: "PLANS", kr: "평면정보", parentKr: "아파트", parentEn: "APT" },
  "/register": { en: "REGISTER", kr: "사전고객등록", parentKr: "홍보센터", parentEn: "MEDIA" },
  "/visit": { en: "VISIT", kr: "방문예약", parentKr: "홍보센터", parentEn: "MEDIA" },
  "/event": { en: "MODEL HOUSE", kr: "견본주택 안내", parentKr: "홍보센터", parentEn: "MEDIA" },
};

function matchesPath(item: { to: string; children?: NavChild[] }, pathname: string): boolean {
  if (item.to === pathname) return true;
  return (item.children || []).some((child) => matchesPath(child, pathname));
}

export function navForPath(pathname: string) {
  return navFor().find((item) => matchesPath(item, pathname));
}

// ─────────────────────────────────────────────────────────────
// 작업지시서 34: arkone-prugio.site 메뉴 = 공식 홈페이지 메뉴와 같은 순서·이름.
// 공식과 다른 곳: ① 홍보센터 「관심고객등록」→「방문예약」 ② 아파트 › 분양안내 맨 앞 「103㎡B 선착순 신청」(유지)
// ③ 2026-11-29 결정: 항공VR·E-모델하우스는 메뉴에서 뺌(주소는 남김, VR 준비 중)
export const NAV_ARKONE_EN: NavItem[] = [
  { krName: "사업안내", enName: "OVERVIEW", to: "/pages/overview", children: [
    { krName: "사업개요", enName: "Overview", to: "/pages/overview" },
    { krName: "입지환경", enName: "Location", to: "/pages/location" },
    { krName: "프리미엄", enName: "Premium", to: "/pages/premium" },
  ] },
  { krName: "청약안내", enName: "INFORMATION", to: "/pages/internetinfo", children: [
    { krName: "인터넷 청약 안내", enName: "Internet", to: "/pages/internetinfo" },
    { krName: "변경된 청약제도", enName: "Change", to: "/pages/changeinfo" },
    { krName: "특별공급 안내", enName: "Special", to: "/pages/docspecial" },
    { krName: "일반공급 안내", enName: "General", to: "/pages/docnormal" },
  ] },
  { krName: "단지안내", enName: "COMPLEX", to: "/pages/masterplan", children: [
    { krName: "단지설계/단지조경", enName: "Masterplan", to: "/pages/masterplan" },
    { krName: "커뮤니티", enName: "Community", to: "/pages/community" },
    { krName: "시스템", enName: "System", to: "/pages/system" },
    { krName: "단지/동호수배치도", enName: "Dongho", to: "/pages/dongho" },
    ...(VR_READY ? [{ krName: "항공VR", enName: "Air VR", to: "/pages/airvr" }] : []),
    { krName: "이동통신설비 협의결과서", enName: "Telecom", to: "/pages/comm_results" },
  ] },
  { krName: "아파트", enName: "APT", to: "/pages/unit", children: [
    { krName: "세대안내", enName: "Units", to: "/pages/unit", children: [
      { krName: "평면정보", enName: "Plans", to: "/pages/unit" },
      ...(VR_READY ? [{ krName: "E-모델하우스", enName: "E-Model House", to: "/pages/emodelhouse" }] : []),
      { krName: "라이프업", enName: "Life Up", to: "/pages/lifeup" },
      { krName: "인테리어", enName: "Interior", to: "/pages/interior" },
      { krName: "마감재리스트", enName: "Texture", to: "/pages/texture" },
    ] },
    { krName: "분양안내", enName: "Sales", to: "/pages/calendar", children: [
      { krName: "103㎡B 선착순 신청", enName: "103B", to: "/register?product=apt&src=b103" },
      { krName: "분양일정", enName: "Calendar", to: "/pages/calendar" },
      { krName: "공급내역", enName: "Supply", to: "/pages/supply" },
      { krName: "모집공고", enName: "Notice", to: "/pages/gonggo" },
      { krName: "서류제출안내(특별공급)", enName: "Docs Special", to: "/pages/docspecial_apt" },
      { krName: "서류제출안내(일반공급)", enName: "Docs General", to: "/pages/docnormal_apt" },
    ] },
    { krName: "계약안내", enName: "Contract", to: "/pages/contract_apt", children: [
      { krName: "계약안내문", enName: "Contract", to: "/pages/contract_apt" },
      { krName: "인지세안내문", enName: "Stamp Tax", to: "/pages/contract_stamptax" },
      { krName: "자금조달계획서", enName: "Financing", to: "/pages/contract_financing" },
    ] },
  ] },
  { krName: "오피스텔", enName: "OT", to: "#popup_soon_officetel", children: [] },
  { krName: "홍보센터", enName: "MEDIA", to: "/visit", children: [
    { krName: "방문예약", enName: "Visit", to: "/visit" },
    { krName: "오시는길", enName: "Contact", to: "/pages/contact" },
    { krName: "언론보도", enName: "News", to: "/board/news_list" },
    { krName: "홍보영상", enName: "Video", to: "/pages/video" },
  ] },
];

/** 지금 도메인의 메뉴: arkone-prugio.site 는 공식과 같은 메뉴, 그 밖은 기존 메뉴 */
export function navFor(): NavItem[] {
  return isArkoneEnHost() ? NAV_ARKONE_EN : NAV;
}

// 작업지시서 34: 새 상세페이지 머리(공식과 같은 영문 제목 · 한글 이름)
Object.assign(PAGE_META, {
  "/pages/internetinfo": { en: "INFORMATION", kr: "인터넷 청약 안내", parentKr: "청약안내", parentEn: "INFORMATION" },
  "/pages/masterplan": { en: "COMPLEX", kr: "단지설계/단지조경", parentKr: "단지안내", parentEn: "COMPLEX" },
  "/pages/community": { en: "COMPLEX", kr: "커뮤니티", parentKr: "단지안내", parentEn: "COMPLEX" },
  "/pages/system": { en: "COMPLEX", kr: "시스템", parentKr: "단지안내", parentEn: "COMPLEX" },
  "/pages/dongho": { en: "COMPLEX", kr: "단지/동호수배치도", parentKr: "단지안내", parentEn: "COMPLEX" },
  "/pages/airvr": { en: "COMPLEX", kr: "항공VR", parentKr: "단지안내", parentEn: "COMPLEX" },
  "/pages/comm_results": { en: "COMPLEX", kr: "이동통신설비 협의결과서", parentKr: "단지안내", parentEn: "COMPLEX" },
  "/pages/unit": { en: "INFORMATION", kr: "평면정보", parentKr: "아파트", parentEn: "APT" },
  "/pages/emodelhouse": { en: "INFORMATION", kr: "E-모델하우스", parentKr: "아파트", parentEn: "APT" },
  "/pages/display": { en: "INFORMATION", kr: "E-모델하우스", parentKr: "아파트", parentEn: "APT" },
  "/pages/lifeup": { en: "INFORMATION", kr: "라이프업", parentKr: "아파트", parentEn: "APT" },
  "/pages/interior": { en: "INFORMATION", kr: "인테리어", parentKr: "아파트", parentEn: "APT" },
  "/pages/texture": { en: "INFORMATION", kr: "마감재리스트", parentKr: "아파트", parentEn: "APT" },
  "/pages/calendar": { en: "NOTICE", kr: "분양일정", parentKr: "아파트", parentEn: "APT" },
  "/pages/supply": { en: "NOTICE", kr: "공급내역", parentKr: "아파트", parentEn: "APT" },
  "/pages/gonggo": { en: "NOTICE", kr: "모집공고", parentKr: "아파트", parentEn: "APT" },
  "/pages/docspecial_apt": { en: "NOTICE", kr: "서류제출안내(특별공급)", parentKr: "아파트", parentEn: "APT" },
  "/pages/docnormal_apt": { en: "NOTICE", kr: "서류제출안내(일반공급)", parentKr: "아파트", parentEn: "APT" },
  "/pages/contract_apt": { en: "NOTICE", kr: "계약안내문", parentKr: "아파트", parentEn: "APT" },
  "/pages/contract_stamptax": { en: "NOTICE", kr: "인지세안내문", parentKr: "아파트", parentEn: "APT" },
  "/pages/contract_financing": { en: "NOTICE", kr: "자금조달계획서", parentKr: "아파트", parentEn: "APT" },
});
