import { AS_OF } from "../../src/lib/sales-switch";
/**
 * Host-based SEO policy (outermost middleware; runs before grok-pwa.ts).
 *
 * - /robots.txt and /sitemap.xml are served per host. The hardcoded Korean www
 *   host gets the full sitemap, www.arkone-prugio.site only its own home page,
 *   anything else (*.vercel.app) the bytes previously served from public/.
 * - On the Korean www host, adds og:url for allowlisted public pages. The URL is
 *   built from the hardcoded KR origin + allowlisted path, never from Host.
 */

const KR_ORIGIN = "https://www.xn--2w2b19sita0u67iz2mi7g.site";
const EN_ORIGIN = "https://www.arkone-prugio.site";
const KR_HOSTS = new Set(["www.xn--2w2b19sita0u67iz2mi7g.site", "www.아크원푸르지오.site"]);
// 2026-11-10 PM 지시: 영문판을 끈다 (src/lib/seo-host.ts 와 같이 바꾼다).
const EN_HOSTS = new Set<string>([]);

/** path -> lastmod (git commit date of the page's last content change). */
const KR_SITEMAP: ReadonlyArray<readonly [string, string]> = [
  ["/", "2026-12-31"],
  ["/pages/overview", "2027-01-01"],
  ["/pages/plans", "2027-01-01"],
  ["/pages/officetel", "2027-01-01"],
  ["/pages/commercial", "2027-01-01"],
  ["/compare", "2026-12-27"],
  ["/pages/schedule", "2026-12-31"],
  ["/103b", "2026-12-27"],
  ["/pages/location", "2027-01-01"],
  ["/pages/contact", "2026-12-31"],
  ["/pages/changeinfo", "2026-12-29"],
  ["/pages/docspecial", "2026-12-29"],
  ["/pages/docnormal", "2026-12-29"],
  ["/pages/premium", "2026-12-27"],
  ["/pages/brand", "2026-12-25"],
  ["/board/news_list", "2026-12-25"],
  ["/pages/video", "2026-11-29"],
];
// /event 는 본문이 짧은 방문 안내라 검색 목록에서 뺐다. head 보강만 그대로 받는다.
const KR_PATHS = new Set([...KR_SITEMAP.map(([p]) => p), "/event"]);

const LEGACY_ROBOTS =
  "User-agent: *\r\nAllow: /\r\n";
const LEGACY_SITEMAP =
  "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\r\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\r\n</urlset>\r\n";

const KR_ROBOTS = [
  "User-agent: *",
  "Allow: /",
  "Disallow: /api/",
  "Disallow: /auth/",
  "",
  "User-agent: GPTBot",
  "User-agent: ClaudeBot",
  "User-agent: Google-Extended",
  "User-agent: Applebot-Extended",
  "User-agent: OAI-SearchBot",
  "User-agent: ChatGPT-User",
  "User-agent: Claude-SearchBot",
  "User-agent: PerplexityBot",
  "Allow: /",
  "Disallow: /api/",
  "Disallow: /auth/",
  "",
  "User-agent: Yeti",
  "Allow: /",
  "Disallow: /api/",
  "Disallow: /auth/",
  "",
  "User-agent: Claude-User",
  "User-agent: Perplexity-User",
  "User-agent: Googlebot",
  "User-agent: Bingbot",
  "User-agent: Daumoa",
  "Allow: /",
  "Disallow: /api/",
  "Disallow: /auth/",
  "",
  "User-agent: Bytespider",
  "Disallow: /",
  "",
  `Sitemap: ${KR_ORIGIN}/sitemap.xml`,
  "",
].join("\n");

const EN_ROBOTS = KR_ROBOTS.replaceAll(KR_ORIGIN, EN_ORIGIN);

/** AEO/GEO (2026-10-04): breadcrumb label per KR page (from each page's title). */
const KR_PAGE_NAMES: Record<string, string> = {
  "/": "청라 아크원 푸르지오",
  "/pages/overview": "사업개요",
  "/compare": "아파트 vs 오피스텔 비교",
  "/pages/compare": "아파트·오피스텔 비교",
  "/pages/schedule": "분양 일정",
  "/pages/officetel": "오피스텔",
  "/pages/commercial": "상업시설",
  "/pages/plans": "아파트 분양가·평면도",
  "/pages/location": "입지",
  "/pages/contact": "모델하우스 위치",
  "/pages/changeinfo": "변경된 청약제도",
  "/pages/docspecial": "특별공급 안내",
  "/pages/docnormal": "일반공급 안내",
  "/pages/premium": "프리미엄",
  "/pages/brand": "히스토리",
  "/board/news_list": "언론보도",
  "/pages/video": "홍보영상",
  "/event": "견본주택 안내",
  "/103b": "청라 아크원 푸르지오 103㎡B 선착순 분양",
};

const EN_PAGE_NAMES: Record<string, string> = {
  "/": "Cheongna Ark-One Prugio",
  "/pages/overview": "Overview",
  "/pages/compare": "Apartment and officetel",
  "/pages/schedule": "Sale schedule",
  "/pages/location": "Location",
  "/pages/contact": "Model house",
  "/pages/changeinfo": "Application changes",
  "/pages/docspecial": "Special supply",
  "/pages/docnormal": "General supply",
  "/pages/premium": "Premium",
  "/pages/brand": "History",
  "/board/news_list": "Press",
  "/pages/video": "Promo video",
  "/event": "MODEL HOUSE",
};

/** KR host only: WebSite + Organization + WebPage(dateModified) + BreadcrumbList JSON-LD. */
const FAQ_PATHS = new Set([
  "/pages/overview",
  "/pages/compare",
  "/pages/schedule",
  "/pages/officetel",
  "/pages/commercial",
  "/103b",
  "/pages/location",
  "/pages/contact",
  "/pages/changeinfo",
  "/pages/docspecial",
  "/pages/docnormal",
  "/pages/brand",
  "/pages/video",
]);
const KR_PAGE_TITLES: Record<string, string> = {
  "/103b": "청라 아크원 푸르지오 103㎡B 선착순 분양",
  "/pages/officetel": "청라 아크원 푸르지오 오피스텔 분양가 | 105·121·136㎡ 선착순 분양",
  "/pages/commercial": "청라 아크원 푸르지오 상가 분양가 | 상업시설 점포별 면적·배치",
  "/pages/plans": "청라 아크원 푸르지오 아파트 분양가·평면도 | 84㎡·103㎡ 6개 타입",
};

function escapeAttr(v: string): string {
  return v
    .replace(/&/g, "\u0026amp;")
    .replace(/"/g, "\u0026quot;")
    .replace(/</g, "\u0026lt;")
    .replace(/>/g, "\u0026gt;");
}

function upsertMeta(html: string, attr: "property" | "name", key: string, content: string): string {
  const tag = `<meta ${attr}="${key}" content="${escapeAttr(content)}">`;
  const re = new RegExp(`<meta\\b[^>]*\\b(?:property|name)\\s*=\\s*(["'])${key}\\1[^>]*>`, "i");
  if (re.test(html)) return html.replace(re, tag);
  return html + tag;
}

function pageJsonLd(path: string, en = false): string {
  // /compare 는 라우트 head 에 WebPage+FAQPage 를 넣는다. 여기서 한 번 더 넣지 않는다.
  if (path === "/compare") return "";
  const origin = en ? EN_ORIGIN : KR_ORIGIN;
  // 홈 WebSite·WebPage 는 라우트 head 가 화면 title 과 같은 name 으로 이미 넣는다. 여기서 같은 @id 를 다시 넣지 않는다.
  if (path === "/" && !en) {
    const orgOnly = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.humanekorea.co.kr/#organization",
          name: "HUMANE KOREA",
        },
      ],
    };
    return `<script type="application/ld+json">${JSON.stringify(orgOnly).replace(/</g, "\\u003c")}</script>`;
  }
  const names = en ? EN_PAGE_NAMES : KR_PAGE_NAMES;
  const brand = en ? "Cheongna Ark-One Prugio" : "청라 아크원 푸르지오";
  const url = `${origin}${path}`;
  const canon = path === "/" ? `${origin}/` : url;
  const lastmod = KR_SITEMAP.find(([p]) => p === path)?.[1];
  const org = {
    "@type": "Organization",
    "@id": "https://www.humanekorea.co.kr/#organization",
    name: "HUMANE KOREA",
  };
  const website = {
    "@type": "WebSite",
    "@id": `${origin}/#website`,
    name: brand,
    url: `${origin}/`,
    inLanguage: en ? "en-US" : "ko-KR",
    publisher: { "@id": org["@id"] },
  };
  const graph: Record<string, unknown>[] = [website, org];
  const webpage: Record<string, unknown> = {
    "@type": "WebPage",
    "@id": `${canon}#webpage`,
    url: canon,
    name: KR_PAGE_TITLES[path] || (path === "/" ? brand : `${names[path]} | ${brand}`),
    inLanguage: en ? "en-US" : "ko-KR",
    isPartOf: { "@id": `${origin}/#website` },
    publisher: { "@id": org["@id"] },
    dateModified: lastmod,
  };
  if (path !== "/") {
    // BreadcrumbList 본문은 SubVisual JSON-LD 1개만 둔다(같은 @id 를 여기서 다시 만들지 않는다).
    webpage.breadcrumb = { "@id": `${url}#breadcrumb` };
    graph.push(webpage);
  } else {
    graph.push(webpage);
  }
  if (FAQ_PATHS.has(path)) {
    webpage.mainEntity = { "@id": `${canon}#faq` };
  }
  if (path === "/pages/overview") {
    const complexId = `${url}#complex`;
    webpage.about = { "@id": complexId };
    graph.push(
      en
        ? {
            "@type": "ApartmentComplex",
            "@id": complexId,
            isPartOf: { "@id": `${canon}#webpage` },
            name: "Cheongna Ark-One Prugio",
            address: "86-1 Cheongna-dong Seohae-gu Incheon",
            numberOfAccommodationUnits: 1855,
          }
        : {
            "@type": "ApartmentComplex",
            "@id": complexId,
            isPartOf: { "@id": `${canon}#webpage` },
            name: "청라 아크원 푸르지오",
            alternateName: ["청라아크원푸르지오", "아크원 푸르지오", "Cheongna Ark-One Prugio"],
            sameAs: ["https://www.arkone-prugio.com/"],
            address: "인천광역시 서해구 청라동 86-1번지",
            numberOfAccommodationUnits: 1855,
          },
    );
  }
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return `<script type="application/ld+json">${json}</script>`;
}

/** RSS 2.0 items: path, title, description. pubDate 는 KR_SITEMAP 의 수정일을 쓴다. */
const RSS_ITEMS: ReadonlyArray<readonly [string, string, string]> = [
  ["/", "청라 아크원 푸르지오 | 아파트 · 오피스텔 · 상업시설 선착순 분양", "청라 아크원 푸르지오 아파트 잔여 세대 전 타입 · 오피스텔 · 상업시설 선착순 분양 중. 모델하우스 방문은 방문예약 필수. 1833-3872."],
  ["/pages/officetel", "청라 아크원 푸르지오 오피스텔 분양가 | 105·121·136㎡ 선착순 분양", "오피스텔 987실 7억 7,140만~14억 500만원(부가세 포함). 타입별·층별 공급금액, 면적, 납부 조건."],
  ["/pages/plans", "청라 아크원 푸르지오 아파트 분양가·평면도 | 84㎡·103㎡ 6개 타입", "84㎡ 8억 3,780만~9억 2,070만원, 103㎡ 10억 8,880만~11억 7,100만원. 타입별 평면도와 발코니 확장비."],
  ["/pages/commercial", "청라 아크원 푸르지오 상가 분양가 | 상업시설 점포별 면적·배치", "아크원 43개 점포 1억 200만~6억 6,600만원(부가세 포함), 피크원 53개 점포."],
  ["/pages/schedule", "청라 아크원 푸르지오 분양가·분양 일정·청약 안내", "입주자모집공고 게시 2026.10.22(목) · 모델하우스 별도 공지 시까지 운영(세부 일정 문의 1833-3872). 분양가(공급금액)는 입주자모집공고문 공급금액표에 주택형·동·층·호별로 공개되어 있습니다. 입주예정 2031년 08월."],
  ["/compare", "청라 아크원 푸르지오 아파트 vs 오피스텔 비교 | 가격·면적·청약자격·전매·중도금", "청라 아크원 푸르지오 아파트 868세대와 오피스텔 987실을 공급금액·전용면적·전용률·주차·청약자격·전매·중도금 조건으로 비교했습니다. 입주자모집공고(2026.10.22)·오피스텔 분양광고(2026.11.20) 기준."],
  ["/pages/overview", "청라 아크원 푸르지오 사업개요 | 868세대·987실", "청라동 86-1번지 M5BL, 지하 5층~지상 49층 6개동, 시행 ㈜청라스마트시티·시공 대우건설."],
  ["/pages/changeinfo", "청라 아크원 푸르지오 청약제도 변경사항 | 청약안내", "청약 전 확인할 청약제도 변경 내용."],
  ["/pages/docspecial", "청라 아크원 푸르지오 특별공급 안내 | 청약 자격", "아파트 잔여 세대 전 타입, 오피스텔, 상업시설을 선착순으로 분양하고 있습니다. 분양받을 수 있는 동 · 호 · 점포는 모델하우스 방문 상담 때 안내합니다. 자격·물량은 2026.10.22 게시 입주자모집공고와 청약홈에서 확인하세요."],
  ["/pages/docnormal", "청라 아크원 푸르지오 일반공급 안내 | 순위·접수", "아파트 잔여 세대 전 타입, 오피스텔, 상업시설을 선착순으로 분양하고 있습니다. 분양받을 수 있는 동 · 호 · 점포는 모델하우스 방문 상담 때 안내합니다. 2026.10.22 공고 기준."],
  ["/pages/contact", "청라 아크원 푸르지오 모델하우스 위치 | 오시는길", "모델하우스 별도 공지 시까지 운영 · 입주자모집공고 게시 2026.10.22(목). 모델하우스 방문은 방문예약 필수입니다."],
  ["/pages/location", "청라 아크원 푸르지오 입지 | 국제업무단지 M5BL", "청라동 86-1번지 국제업무단지 M5BL 교통·생활 환경과 근거 자료."],
  ["/pages/video", "청라 아크원 푸르지오 홍보영상 | 사업 소개", "사업주체가 공개한 단지 소개 영상."],
  ["/board/news_list", "청라 아크원 푸르지오 언론보도 | 분양 관련 기사", "청라 아크원 푸르지오 관련 언론보도 목록."],
];

const EN_RSS: ReadonlyArray<readonly [string, string, string, string]> = [
  ["/", "Cheongna Ark-One Prugio | Guide", "Notice posted 22 Oct 2026. Model house opens 30 Oct. Apt 868 units and officetel 987 rooms.", "Tue, 06 Oct 2026 10:51:38 +0900"],
  ["/pages/schedule", "Ark-One Price and Schedule", "Notice posted 22 Oct 2026. Contract 22-24 Nov. Supply amounts are on notice pages 6 to 20. Call 1833-3872.", "Tue, 06 Oct 2026 10:51:38 +0900"],
  ["/compare", "Ark-One Apt and Officetel", "Compare Apt 868 units and officetel 987 rooms by area parking and schedule.", "Sun, 04 Oct 2026 11:07:31 +0900"],
  ["/pages/overview", "Ark-One Overview | 868 Units", "Cheongna-dong 86-1 M5. Apt 868 units and officetel 987 rooms. Developer Cheongna Smart City. Builder Daewoo E&C.", "Sun, 04 Oct 2026 11:07:31 +0900"],
  ["/pages/changeinfo", "Ark-One Application Changes", "Application rule changes to check before applying. The notice was posted on 22 Oct 2026.", "Sun, 04 Oct 2026 11:07:31 +0900"],
  ["/pages/docspecial", "Ark-One Special Supply", "Special supply opens 2 Nov. Volumes and eligibility are in the notice posted on 22 Oct 2026.", "Sun, 04 Oct 2026 11:07:31 +0900"],
  ["/pages/docnormal", "Ark-One General Supply", "First rank 3 Nov. Second rank 4 Nov. Winners on 10 Nov. See the notice posted on 22 Oct 2026.", "Sun, 04 Oct 2026 11:07:31 +0900"],
  ["/pages/contact", "Ark-One Model House | Visit", "Model house open until further notice. Notice posted 22 Oct 2026. Call before you visit.", "Sun, 04 Oct 2026 11:07:31 +0900"],
  ["/pages/location", "Ark-One Location | M5 Block", "Cheongna-dong 86-1 in the International Business District. Transport and daily life with sources.", "Sun, 04 Oct 2026 10:51:35 +0900"],
  ["/pages/video", "Ark-One Promo Video", "Complex introduction video released by the project entity.", "Tue, 06 Oct 2026 10:51:38 +0900"],
  ["/board/news_list", "Ark-One Press Coverage", "Press list for Cheongna Ark-One Prugio.", "Tue, 06 Oct 2026 10:51:38 +0900"],
];

function xmlEsc(v: string): string {
  return v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const rssDate = (day: string) => new Date(`${day}T09:00:00+09:00`).toUTCString();
const KR_MOD = new Map(KR_SITEMAP);
const KR_LATEST = KR_SITEMAP.map(([, d]) => d).sort().at(-1)!;

function rssFeed(en = false, legacy = false): string {
  const origin = en || legacy ? EN_ORIGIN : KR_ORIGIN;
  const rows = en ? EN_RSS : RSS_ITEMS.map(([p, t, d]) => [p, t, d, rssDate(KR_MOD.get(p) ?? KR_LATEST)] as const);
  const items = rows.map(
    ([path, title, desc, date]) =>
      `<item><title>${xmlEsc(title)}</title><link>${origin}${path}</link><guid isPermaLink="true">${origin}${path}</guid><description>${xmlEsc(desc)}</description><pubDate>${date}</pubDate></item>`,
  ).join("\n");
  const title = en ? "Cheongna Ark-One Prugio sale schedule and application" : "청라 아크원 푸르지오 분양 일정·청약 안내";
  const desc = en ? "Cheongna Ark-One Prugio pages for schedule comparison and application" : "청라 아크원 푸르지오 분양 일정·비교·청약 안내 페이지 목록";
  const lang = en ? "en" : "ko";
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n<channel>\n<title>${title}</title>\n<link>${origin}/</link>\n<atom:link href="${origin}/rss.xml" rel="self" type="application/rss+xml"/>\n<description>${desc}</description>\n<language>${lang}</language>\n<lastBuildDate>${rssDate(KR_LATEST)}</lastBuildDate>\n${items}\n</channel>\n</rss>\n`;
}

function krSitemap(): string {
  const urls = KR_SITEMAP.map(
    ([path, lastmod]) => `  <url>\n    <loc>${KR_ORIGIN}${path}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`,
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function enSitemap(): string {
  return krSitemap().replaceAll(KR_ORIGIN, EN_ORIGIN);
}

/** 2027-01-02 PM 지시: www.arkone-prugio.site 는 전용 첫 화면 1개만 검색에 연다(하위 페이지는 한글 도메인과 같은 글). */
const A4_SITEMAP = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${EN_ORIGIN}/</loc>\n    <lastmod>2026-12-31</lastmod>\n  </url>\n</urlset>\n`;

interface SeoEvent {
  url: URL;
  req: { method: string; headers: Headers };
}


function isStaticAsset(path: string): boolean {
  if (path.startsWith("/resources/") || path.startsWith("/assets/") || path.startsWith("/_next/")) return true;
  const last = path.split("/").pop() ?? "";
  return last.includes(".");
}

function isKr(event: SeoEvent): boolean {
  const raw =
    event.req.headers.get("x-forwarded-host") ?? event.req.headers.get("host") ?? event.url.host;
  const host = String(raw ?? "").split(",")[0].trim().split(":")[0].toLowerCase();
  return KR_HOSTS.has(host);
}

function isEn(event: SeoEvent): boolean {
  const raw =
    event.req.headers.get("x-forwarded-host") ?? event.req.headers.get("host") ?? event.url.host;
  const host = String(raw ?? "").split(",")[0].trim().split(":")[0].toLowerCase();
  return EN_HOSTS.has(host);
}

const A4_HOSTS = new Set(["www.arkone-prugio.site"]);
const A4_NAVER_META =
  '<meta name="naver-site-verification" content="29a3f7f67476a2262f1d585cda32ed4ef116415c" />';
const NAVER_FILE = "/navercb4afd4b34b3cb9921b3753ba42928b5.html";
const NAVER_FILE_BODY = "naver-site-verification: navercb4afd4b34b3cb9921b3753ba42928b5.html\n";

// llms.txt 는 화면 문구와 같은 뜻으로 둔다.
function llmsA3(): string {
  return `# 청라 아크원 푸르지오
일정: 입주자모집공고 게시 2026.10.22(목) · 모델하우스 별도 공지 시까지 운영 · 세부 일정은 대표번호 1833-3872로 문의
기준일: ${AS_OF.replaceAll(".", "-")}
대표번호: 1833-3872
- [CHEONG NA ARK-ONE PRUGIO 청라 아크원 푸르지오](https://www.xn--2w2b19sita0u67iz2mi7g.site/): 청라 아크원 푸르지오 아파트 잔여 세대 전 타입 · 오피스텔 · 상업시설 선착순 분양 중. 모델하우스 방문은 방문예약 필수. 1833-3872.
- [청라 아크원 푸르지오 분양 개요 한눈에 보기](https://www.xn--2w2b19sita0u67iz2mi7g.site/pages/overview): 청라 아크원 푸르지오 사업개요·세대수. 청라동 86-1 M5BL, 지하 5~지상 49층 6개동, 아파트 868세대·오피스텔 987실, 시행 청라스마트시티·시공 대우건설.
- [청라 아크원 푸르지오 아파트 vs 오피스텔 비교](https://www.xn--2w2b19sita0u67iz2mi7g.site/compare): 청라 아크원 푸르지오 아파트와 오피스텔 987실을 공급금액·전용면적·청약자격·일정으로 비교한 허브 페이지입니다. 두 상품 모두 선착순 분양 중입니다.
- [청라 아크원 푸르지오 분양 일정 | 선착순 분양](https://www.xn--2w2b19sita0u67iz2mi7g.site/pages/schedule): 청라 아크원 푸르지오 날짜별 일정표. 아파트 · 오피스텔 · 상업시설 선착순 분양.
- [청라 아크원 푸르지오 오피스텔 분양가](https://www.xn--2w2b19sita0u67iz2mi7g.site/pages/officetel): 오피스텔 987실 7억 7,140만~14억 500만원(부가세 포함). 타입별·층별 공급금액, 전용면적, 납부 조건.
- [청라 아크원 푸르지오 아파트 분양가·평면도](https://www.xn--2w2b19sita0u67iz2mi7g.site/pages/plans): 84㎡ 8억 3,780만~9억 2,070만원, 103㎡ 10억 8,880만~11억 7,100만원. 6개 타입 평면도와 발코니 확장비.
- [청라 아크원 푸르지오 상가 분양가](https://www.xn--2w2b19sita0u67iz2mi7g.site/pages/commercial): 아크원 43개 점포 1억 200만~6억 6,600만원, 피크원 53개 점포 1억 4,400만~5억 6,000만원(부가세 포함).
- [청라 아크원 푸르지오 103㎡B | 선착순 분양](https://www.xn--2w2b19sita0u67iz2mi7g.site/103b): 청라 아크원 푸르지오 103㎡B 선착순 분양. 분양받을 수 있는 동·호는 모델하우스 방문 상담 때 안내합니다.
- [청라 아크원 푸르지오 입지 요약](https://www.xn--2w2b19sita0u67iz2mi7g.site/pages/location): 청라 아크원 푸르지오 입지. 청라동 86-1번지 국제업무단지 M5BL, 청라하늘대교, 7호선 국제업무단지역(건설 중 · 개통시기 미정) 등 교통·생활 환경과 근거 자료.
- [청라 아크원 푸르지오 모델하우스 안내](https://www.xn--2w2b19sita0u67iz2mi7g.site/pages/contact): 청라 아크원 푸르지오 모델하우스 방문은 방문예약 필수. 별도 공지 시까지 운영 · 대표번호 1833-3872.
- [청라 아크원 푸르지오 청약 전 확인할 청약제도 변경 사항](https://www.xn--2w2b19sita0u67iz2mi7g.site/pages/changeinfo): 청라 아크원 푸르지오 청약 전 확인할 청약제도 변경 내용. 공급 유형·자격·청약 일정은 2026.10.22(목) 게시된 입주자모집공고 기준입니다.
- [청라 아크원 푸르지오 특별공급 안내 요약](https://www.xn--2w2b19sita0u67iz2mi7g.site/pages/docspecial): 청라 아크원 푸르지오 특별공급 안내. 아파트 잔여 세대 전 타입, 오피스텔, 상업시설을 선착순으로 분양하고 있습니다. 분양받을 수 있는 동 · 호 · 점포는 모델하우스 방문 상담 때 안내합니다. 자격·물량은 2026.10.22 게시 입주자모집공고와 청약홈에서 확인하세요.
- [청라 아크원 푸르지오 일반공급 안내 요약](https://www.xn--2w2b19sita0u67iz2mi7g.site/pages/docnormal): 청라 아크원 푸르지오 일반공급 안내. 아파트 잔여 세대 전 타입, 오피스텔, 상업시설을 선착순으로 분양하고 있습니다. 분양받을 수 있는 동 · 호 · 점포는 모델하우스 방문 상담 때 안내합니다. 2026.10.22 공고 기준.
- [청라 아크원 푸르지오 프리미엄](https://www.xn--2w2b19sita0u67iz2mi7g.site/pages/premium): 청라 아크원 푸르지오 프리미엄. 2,911세대·실 브랜드타운, 오션·시티뷰(일부 세대), 분양가 상한제 적용, 팬트리 2개소 이상 등 사업주체 공개 상품 특징을 정리했습니다.
- [청라 아크원 푸르지오 히스토리·주변 개발 일정](https://www.xn--2w2b19sita0u67iz2mi7g.site/pages/brand): 청라 아크원 푸르지오 히스토리. 청라 주변 개발 계획을 연도별로 정리했습니다. 일정은 예정·계획 기준이며 관계기관 사정에 따라 변경될 수 있습니다.
- [청라 아크원 푸르지오 언론보도](https://www.xn--2w2b19sita0u67iz2mi7g.site/board/news_list): 청라 아크원 푸르지오 관련 언론보도 목록. 공급 일정·청라국제업무단지 개발 관련 기사를 언론사 원문 기준으로 정리했습니다.
- [청라 아크원 푸르지오 홍보영상](https://www.xn--2w2b19sita0u67iz2mi7g.site/pages/video): 청라 아크원 푸르지오 홍보영상 모음입니다. 사업주체가 공개한 단지 소개 영상을 확인할 수 있으며, 상담은 대표번호 1833-3872로 문의하세요.
- [견본주택 안내](https://www.xn--2w2b19sita0u67iz2mi7g.site/event): 청라 아크원 푸르지오 모델하우스는 별도 공지 시까지 운영합니다. 모델하우스 방문은 방문예약 필수입니다. 방문예약은 1833-3872로 문의하세요.
`;
}

function isA4(event: SeoEvent): boolean {
  const raw =
    event.req.headers.get("x-forwarded-host") ?? event.req.headers.get("host") ?? event.url.host;
  const host = String(raw ?? "").split(",")[0].trim().split(":")[0].toLowerCase();
  return A4_HOSTS.has(host);
}

function injectA4Naver(response: Response): Response {
  const marker = "</head>";
  let done = false;
  let carry = "";
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  const body = response.body!.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        if (done) {
          controller.enqueue(chunk);
          return;
        }
        carry += decoder.decode(chunk, { stream: true });
        const at = carry.indexOf(marker);
        if (at === -1) return;
        done = true;
        const head = carry.slice(0, at);
        const extra = head.includes(A4_NAVER_META) ? "" : A4_NAVER_META;
        controller.enqueue(encoder.encode(head + extra));
        controller.enqueue(encoder.encode(marker + carry.slice(at + marker.length)));
        carry = "";
      },
      flush(controller) {
        const rest = carry + decoder.decode();
        if (rest) controller.enqueue(encoder.encode(rest));
      },
    }),
  );
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  return new Response(body, { status: response.status, statusText: response.statusText, headers });
}

const TEXT_HEADERS = {
  "cache-control": "public, max-age=0, must-revalidate",
  vary: "Host, X-Forwarded-Host",
};

// Naver Search Advisor + Bing Webmaster ownership tags — Korean www host home page only.
// 3c9a81c6… is the older Naver token (rendered by __root.tsx on legacy hosts only); restored here for the KR home.
const NAVER_VERIFICATION_TAG =
  '<meta name="naver-site-verification" content="de62f79902ef13d12123bd871fb74794666efd56" />' +
  '<meta name="naver-site-verification" content="3c9a81c691a4cdec3415b6d3e7f832ea0015e2a9" />' +
  '<meta name="msvalidate.01" content="1CA8C4AC579A0BA4C40BC37CD046AC48" />';

function decodeEntities(v: string): string {
  return v
    .replace(/\u0026lt;/g, "<")
    .replace(/\u0026gt;/g, ">")
    .replace(/\u0026quot;/g, '"')
    .replace(/\u0026#39;/g, "'")
    .replace(/\u0026amp;/g, "\u0026");
}

function decorateKrHead(head: string, path: string, ogUrl: string): string {
  const title = decodeEntities((head.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "").trim();
  const descTag = (head.match(/<meta\b[^>]*>/gi) || []).find((t) => /name\s*=\s*["']description["']/i.test(t));
  const desc = descTag ? decodeEntities((descTag.match(/content\s*=\s*["']([^"']*)["']/i) || [])[1] || "") : "";
  // grok-pwa.ts 가 뒤에 덧붙이는 매니페스트·아이콘은 이 호스트의 것과 겹치므로 뺀다.
  let next = head.replace(/<link\b[^>]*href="\/__grok\/(?:manifest\.webmanifest|icon-180\.png)"[^>]*>/g, "");
  if (title) {
    next = upsertMeta(next, "property", "og:title", title);
    next = upsertMeta(next, "name", "twitter:title", title);
  }
  if (desc) {
    next = upsertMeta(next, "property", "og:description", desc);
    next = upsertMeta(next, "name", "twitter:description", desc);
  }
  next = upsertMeta(next, "property", "og:site_name", "청라 아크원 푸르지오");
  next = upsertMeta(next, "property", "og:locale", "ko_KR");
  next = upsertMeta(next, "property", "og:url", ogUrl);
  if (path === "/") {
    next += NAVER_VERIFICATION_TAG;
  }
  next += pageJsonLd(path, false);
  return next;
}

function injectOgUrl(response: Response, ogUrl: string, path: string, kr: boolean): Response {
  const marker = "</head>";
  let done = false;
  let carry = "";
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  const body = response.body!.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        if (done) {
          controller.enqueue(chunk);
          return;
        }
        carry += decoder.decode(chunk, { stream: true });
        const at = carry.indexOf(marker);
        if (at === -1) return;
        done = true;
        const head = kr ? decorateKrHead(carry.slice(0, at), path, ogUrl) : carry.slice(0, at) + `<meta property="og:url" content="${ogUrl}">` + pageJsonLd(path, true);
        controller.enqueue(encoder.encode(head));
        controller.enqueue(encoder.encode(marker + carry.slice(at + marker.length)));
        carry = "";
      },
      flush(controller) {
        const rest = carry + decoder.decode();
        if (rest) controller.enqueue(encoder.encode(rest));
      },
    }),
  );
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  return new Response(body, { status: response.status, statusText: response.statusText, headers });
}

export default async function seoHostMiddleware(
  event: SeoEvent,
  next: () => unknown | Promise<unknown>,
): Promise<unknown> {
  const method = (event.req.method ?? "GET").toUpperCase();
  if (method !== "GET" && method !== "HEAD") return next();
  const path = event.url.pathname;

  // KR host: trailing-slash HTML paths 308 to the slashless URL. Query preserved.
  // Root, /api/, and static assets stay as-is (framework 307 must not win on pages).
  if (
    (method === "GET" || method === "HEAD") &&
    isKr(event) &&
    path.length > 1 &&
    path.endsWith("/") &&
    !path.startsWith("/api/") &&
    !isStaticAsset(path)
  ) {
    const bare = path.replace(/\/+$/, "") || "/";
    return new Response(null, {
      status: 308,
      headers: {
        location: bare + event.url.search,
        ...TEXT_HEADERS,
      },
    });
  }

  // KR host: 대문자가 섞인 페이지 주소는 소문자 한 주소로 모은다(/103B → /103b).
  if (isKr(event) && path !== path.toLowerCase() && KR_PATHS.has(path.toLowerCase())) {
    return new Response(null, { status: 301, headers: { location: path.toLowerCase() + event.url.search, ...TEXT_HEADERS } });
  }

  if (path === "/llms.txt") {
    if (!isKr(event)) {
      return new Response(method === "HEAD" ? null : "Not Found", {
        status: 404,
        headers: { "content-type": "text/plain; charset=utf-8", ...TEXT_HEADERS },
      });
    }
    return new Response(method === "HEAD" ? null : llmsA3(), {
      status: 200,
      headers: { "content-type": "text/plain; charset=utf-8", ...TEXT_HEADERS },
    });
  }

  if (path === NAVER_FILE) {
    // public/ 정적 파일은 Vercel filesystem이 미들웨어보다 먼저 200을 돌려 A3에도 열린다.
    if (!isA4(event)) {
      return new Response(method === "HEAD" ? null : "Not Found", {
        status: 404,
        headers: { "content-type": "text/plain; charset=utf-8", ...TEXT_HEADERS },
      });
    }
    return new Response(method === "HEAD" ? null : NAVER_FILE_BODY, {
      status: 200,
      headers: { "content-type": "text/html; charset=utf-8", ...TEXT_HEADERS },
    });
  }

  if (path === "/robots.txt") {
    const body = isEn(event) ? EN_ROBOTS : isKr(event) ? KR_ROBOTS : isA4(event) ? EN_ROBOTS : LEGACY_ROBOTS;
    return new Response(method === "HEAD" ? null : body, {
      headers: { "content-type": "text/plain; charset=utf-8", ...TEXT_HEADERS },
    });
  }
  if (path === "/rss.xml") {
    return new Response(method === "HEAD" ? null : rssFeed(isEn(event), isA4(event)), {
      headers: { "content-type": "application/rss+xml; charset=utf-8", ...TEXT_HEADERS },
    });
  }
  if (path === "/sitemap.xml") {
    const body = isEn(event) ? enSitemap() : isKr(event) ? krSitemap() : isA4(event) ? A4_SITEMAP : LEGACY_SITEMAP;
    return new Response(method === "HEAD" ? null : body, {
      headers: { "content-type": "application/xml", ...TEXT_HEADERS },
    });
  }

  if (method !== "GET" || !KR_PATHS.has(path) || !(isKr(event) || isEn(event))) {
    if (!(method === "GET" && path === "/" && isA4(event))) return next();
    const result = await next();
    if (
      result instanceof Response &&
      result.status === 200 &&
      result.body &&
      String(result.headers.get("content-type") ?? "").includes("text/html") &&
      !result.headers.get("content-encoding")
    ) {
      return injectA4Naver(result);
    }
    return result;
  }

  const result = await next();
  if (
    result instanceof Response &&
    result.status === 200 &&
    result.body &&
    String(result.headers.get("content-type") ?? "").includes("text/html") &&
    !result.headers.get("content-encoding")
  ) {
    const en = isEn(event);
    return injectOgUrl(result, `${en ? EN_ORIGIN : KR_ORIGIN}${path}`, path, !en);
  }
  return result;
}
