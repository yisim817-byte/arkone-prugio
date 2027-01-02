import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";
import { SITE_NAME } from "@/lib/site-data";
import { EN_ORIGIN, KR_ORIGIN, isArkoneHost, isEnHost, isIndexablePath, isKrHost } from "@/lib/seo-host";
import { META_PIXEL_BOOTSTRAP } from "@/lib/meta-pixel";
import { MetaPixelTracker } from "@/components/meta-pixel-tracker";
import { ArkoneEntry, SharedOverlays } from "@/components/arkone-root";

export const Route = createRootRoute({
  head: ({ matches }) => {
    const en = isEnHost();
    const rssOrigin = isKrHost() ? KR_ORIGIN : EN_ORIGIN;
    return {
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      // 2026-11-10 PM 지시: 브라우저 자동번역이 화면 글자를 바꾸지 못하게 한다.
      { name: "google", content: "notranslate" },
      // 구 네이버 토큰은 레거시 호스트에서만 유지. 한글 도메인은 홈에만 de62f799·msvalidate(미들웨어)를 둔다.
      ...(isKrHost() ? [] : [{ name: "naver-site-verification", content: "3c9a81c691a4cdec3415b6d3e7f832ea0015e2a9" }]),
      { title: en ? "Cheongna Ark-One Prugio | Guide" : SITE_NAME },
      {
        name: "description",
        content: en
          ? "Notice posted 22 Oct 2026. Model house opens 30 Oct. Contract 22-24 Nov. Apt 868 units."
          : "청라 아크원 푸르지오 분양 정보 안내",
      },
      { name: "color-scheme", content: "only light" },
      { name: "theme-color", content: "#004B45" },
      {
        name: "robots",
        content:
          // 2027-01-02 PM 지시: www.arkone-prugio.site 는 이 주소만의 첫 화면(/)만 검색에 연다. 하위 페이지는 한글 도메인과 같은 글이라 계속 제외한다.
          (isKrHost() || en || (isArkoneHost() && matches[matches.length - 1]?.pathname === "/")) &&
          matches.length > 1 &&
          matches[matches.length - 1]?.routeId !== "__root__" &&
          !matches.some((m) => m.status === "notFound" || m.status === "error") &&
          isIndexablePath(matches[matches.length - 1]?.pathname ?? "")
            ? "index,follow"
            : "noindex,follow",
      },
    ],
    links: [
      { rel: "icon", type: "image/png", sizes: "144x144", href: "/g-icon-144.png?v=20261009" },
      { rel: "shortcut icon", href: "/g-icon-144.png?v=20261009" },
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: en ? "Cheongna Ark-One Prugio RSS" : "청라 아크원 푸르지오 분양 일정·청약 RSS",
        href: `${rssOrigin}/rss.xml`,
      },
      { rel: "stylesheet", href: appCss },
      ...(isKrHost()
        ? [
            { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
            { rel: "manifest", href: "/site.webmanifest" },
          ]
        : [
            { rel: "apple-touch-icon", href: "/g-icon-180.png" },
            { rel: "manifest", href: "/__grok/manifest.webmanifest" },
          ]),
      {
        rel: "stylesheet",
        href: "https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2.0.5/fonts/static/woff2/SUIT.css",
        integrity: "sha384-mMsv9ePXdDSZ5/ow3/9MfU9yh0kB3kl9FhTuYEPbeOmoJWs1mpXtQ2AlPvHVDLqs",
        crossOrigin: "anonymous",
      },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "preload", as: "style", href: "https://fonts.googleapis.com/css2?family=Aboreto&display=swap" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Aboreto&display=swap" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/earlyaccess/nanummyeongjo.css",
      },
    ],
  };
  },
  component: () => (
    <html lang={isEnHost() ? "en" : "ko"} translate="no" className="notranslate" suppressHydrationWarning>
      <head>
        <HeadContent />
        {/* 2026-12-01 메타 픽셀 기본 코드(PageView) — src/lib/meta-pixel.ts */}
        <script id="meta-pixel" dangerouslySetInnerHTML={{ __html: META_PIXEL_BOOTSTRAP }} />
      </head>
      <body>
        <PreviewHostBridge />
        <MetaPixelTracker />
        {isArkoneHost() ? <ArkoneEntry /> : null}
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
        {/* 첫 화면 팝업 · 상단 띠. www.arkone-prugio.site 첫 화면에서만 뺀다(ARK-1231). */}
        <SharedOverlays />
        {/* 2026-12-22 AI 상담 「무엇이든 물어보세요」 — public/assets/chatbot.js, API는 server/middleware/05-ai-chat.ts */}
        <script src="/assets/chatbot.js?v=20261231b" defer />
      </body>
    </html>
  ),
});
