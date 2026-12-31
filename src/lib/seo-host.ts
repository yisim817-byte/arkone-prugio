import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHeader, getRequestUrl } from "@tanstack/react-start/server";

/**
 * Host-based indexing policy (hardcoded allowlist).
 * Only the Korean www host is indexable. The request Host header is ONLY used
 * to pick a boolean; it is never echoed into canonical / og:url / JSON-LD.
 */
export const KR_ORIGIN = "https://www.xn--2w2b19sita0u67iz2mi7g.site";
export const LEGACY_ORIGIN = "https://www.arkone-prugio.site";

const KR_HOSTS = new Set(["www.xn--2w2b19sita0u67iz2mi7g.site", "www.아크원푸르지오.site"]);

/** Public information pages that may be indexed on the Korean www host. */
export const INDEXABLE_PATHS = [
  "/",
  "/pages/overview",
  "/compare",
  "/pages/schedule",
  "/pages/brand",
  "/pages/contact",
  "/pages/location",
  "/pages/premium",
  "/pages/changeinfo",
  "/pages/docspecial",
  "/pages/docnormal",
  "/board/news_list",
  "/pages/video",
  "/103b",
  "/pages/officetel",
  "/pages/commercial",
  "/pages/plans",
] as const;

const INDEXABLE = new Set<string>(INDEXABLE_PATHS);

const readHost = createIsomorphicFn()
  .server(() => getRequestHeader("x-forwarded-host") ?? getRequestHeader("host") ?? "")
  .client(() => (typeof window === "undefined" ? "" : window.location.host));

export function normalizeHost(raw: string | null | undefined): string {
  return String(raw ?? "")
    .split(",")[0]
    .trim()
    .split(":")[0]
    .toLowerCase();
}

export function isKrHostName(raw: string | null | undefined): boolean {
  return KR_HOSTS.has(normalizeHost(raw));
}

export function isKrHost(): boolean {
  try {
    return isKrHostName(readHost());
  } catch {
    return false;
  }
}

export const EN_ORIGIN = "https://www.arkone-prugio.site";
// 2026-11-10 PM 지시: 영문판을 끈다. www.arkone-prugio.site 도 한국어 화면으로 나간다(영문 문구·파일은 그대로 둠).
const EN_HOSTS = new Set<string>([]);

export function isEnHostName(raw: string | null | undefined): boolean {
  return EN_HOSTS.has(normalizeHost(raw));
}

export function isEnHost(): boolean {
  try {
    return isEnHostName(readHost());
  } catch {
    return false;
  }
}

// 2026-11-10 PM 지시: 오피스텔·상가 메인(v2). 23:00 www.arkone-prugio.site 먼저, 23:07 한글 도메인(아크원푸르지오.site)에도 적용.
const OT_MAIN_HOSTS = new Set<string>(["www.arkone-prugio.site", "www.xn--2w2b19sita0u67iz2mi7g.site", "www.아크원푸르지오.site"]);

// 메인 랜딩 v1 을 켜는 주소. ARK-1226-FCFSALL(PM 2026-12-26): www.arkone-prugio.site 도 같은 내용으로 나오게 넣었다.
const LANDING_V1_HOSTS = new Set<string>(["www.xn--2w2b19sita0u67iz2mi7g.site", "www.아크원푸르지오.site", "xn--2w2b19sita0u67iz2mi7g.site", "아크원푸르지오.site", "www.arkone-prugio.site", "arkone-prugio.site"]);

export function isLandingV1HostName(raw: string | null | undefined): boolean {
  const host = normalizeHost(raw);
  return LANDING_V1_HOSTS.has(host) || host.endsWith(".vercel.app") || host === "localhost" || host === "127.0.0.1";
}

export function isLandingV1Host(): boolean {
  try {
    return isLandingV1HostName(readHost());
  } catch {
    return false;
  }
}

// ARK-1229: 새 영상 히어로는 한글 도메인만. www.arkone-prugio.site 는 기존 첫 화면을 그대로 둔다.
// 미리보기(*.vercel.app)는 새 히어로로 보이고, ?site=arkone 을 붙이면 arkone-prugio.site 화면으로 보인다.
const readSearch = createIsomorphicFn()
  .server(() => getRequestUrl().search)
  .client(() => (typeof window === "undefined" ? "" : window.location.search));

// ARK-1231: www.arkone-prugio.site 전용 첫 화면. 미리보기는 ?site=arkone 이거나 주소에 arkone-home(브랜치 이름)이 들어 있을 때 켠다.
export function isArkoneHost(): boolean {
  try {
    const host = normalizeHost(readHost());
    if (host === "www.arkone-prugio.site" || host === "arkone-prugio.site") return true;
    if (!host.endsWith(".vercel.app") && host !== "localhost" && host !== "127.0.0.1") return false;
    const site = new URLSearchParams(readSearch()).get("site");
    return site === "arkone" || (site !== "kr" && host.includes("arkone-home"));
  } catch {
    return false;
  }
}

export function isHeroKrHost(): boolean {
  try {
    const host = normalizeHost(readHost());
    return KR_HOSTS.has(host) || (host.endsWith(".vercel.app") && !isArkoneHost());
  } catch {
    return false;
  }
}

export function isOtMainHost(): boolean {
  try {
    const host = normalizeHost(readHost());
    // 미리보기(*.vercel.app)는 운영 한글·arkone-prugio.site 와 같은 첫 화면(오피스텔 팝업)으로 본다.
    return OT_MAIN_HOSTS.has(host) || host.endsWith(".vercel.app");
  } catch {
    return false;
  }
}

/** Korean string on the Korean host, English string on www.arkone-prugio.site. */
export function tx<T>(ko: T, en: T): T {
  return isEnHost() ? en : ko;
}

export function isIndexablePath(pathname: string): boolean {
  return INDEXABLE.has(pathname);
}

/** Canonical link for a route path. Legacy hosts keep the exact previous URL. */
export function canonicalLinks(path: string) {
  const origin = isEnHost() ? EN_ORIGIN : isKrHost() ? KR_ORIGIN : LEGACY_ORIGIN;
  return [{ rel: "canonical", href: `${origin}${path}` }];
}

/** FAQPage JSON-LD. 영문 호스트가 꺼져 있으므로 미리보기·arkone-prugio.site 에도 화면과 같은 한국어 FAQ를 넣는다. */
export function faqJsonLd(faq: { q: string; a: string }[], path: string) {
  if (isEnHost() || faq.length === 0) return [];
  const origin = isKrHost() ? KR_ORIGIN : LEGACY_ORIGIN;
  const canon = `${origin}${path}`;
  return [
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${canon}#faq`,
        isPartOf: { "@id": `${canon}#webpage` },
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      }),
    },
  ];
}

/** 상단 배너(SubVisual)가 없는 페이지용 2단 BreadcrumbList JSON-LD. */
export function breadcrumbJsonLd(name: string, path: string) {
  const origin = isKrHost() ? KR_ORIGIN : LEGACY_ORIGIN;
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${origin}${path}#breadcrumb`,
      isPartOf: { "@id": `${origin}${path}#webpage` },
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: `${origin}/` },
        { "@type": "ListItem", position: 2, name, item: `${origin}${path}` },
      ],
    }),
  };
}
