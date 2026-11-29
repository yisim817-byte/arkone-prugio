/* 작업지시서 34 — 공식 홈페이지 상세페이지와 같은 화면을 arkone-prugio.site 에 낸다.
   · 본문 HTML 은 src/official-pages/<slug>.html (apply/mirror-official.mjs 가 공식 페이지의 div.page_content 안쪽을 그대로 가져와 만든다)
   · 이미지는 공식과 같은 경로(/resources/...)에 공식과 같은 파일
   · 모양은 public/official-pages/official-pages.css (.off-page 안에서만 적용) — 그록이 공식 화면과 같게 작성
   · 탭: 공식 마크업(role=tab · aria-controls · tab__panel · is-active)을 그대로 움직인다. ?tab=84A 지원. E-모델하우스는 iframe 주소만 바꾼다. */
import { useEffect, useRef } from "react";
import { SiteShell } from "@/components/site-shell";

const PAGES = import.meta.glob("../official-pages/*.html", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export const OFFICIAL_PAGES_CSS = "/official-pages/official-pages.css?v=20261130c";

/* VR(항공VR · E-모델하우스)은 공식 서버가 VR 파일을 바깥에 내주지 않고(바깥 도메인 iframe 도 막음) 아직 원본이 없다.
   원본 VR 파일을 public/vr/vr-air/ · public/vr/vtour/ 에 올리면 VR_READY 를 true 로 바꾼다. 그 전에는 빈 화면 대신 안내를 보인다. */
import { VR_READY } from "@/lib/vr";
export { VR_READY };
const VR_HOLD =
  '<div class="vr-hold" role="note"><p class="vr-hold__title">VR 화면 준비 중</p>' +
  '<p class="vr-hold__text">모델하우스에 방문하시거나 대표번호 <a href="tel:18333872">1833-3872</a>로 문의해 주세요.</p></div>';

export function officialHtml(slug: string): string {
  const html = PAGES[`../official-pages/${slug}.html`] ?? "";
  return VR_READY ? html : html.replace(/<iframe\b[^>]*\bsrc="\/vr\/[^"]*"[^>]*>\s*<\/iframe>/g, VR_HOLD);
}

export function OfficialMirror({ slug, path }: { slug: string; path: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const offs: Array<() => void> = [];
    root.querySelectorAll<HTMLElement>('[role="tablist"]').forEach((list) => {
      const tabs = Array.from(list.querySelectorAll<HTMLElement>('[role="tab"]'));
      const select = (t: HTMLElement) => {
        tabs.forEach((x) => {
          const on = x === t;
          x.classList.toggle("is-active", on);
          x.setAttribute("aria-selected", on ? "true" : "false");
          x.tabIndex = on ? 0 : -1;
          const id = x.getAttribute("aria-controls");
          const shared = tabs.filter((y) => y.getAttribute("aria-controls") === id).length > 1;
          const panel = id ? root.querySelector<HTMLElement>(`#${CSS.escape(id)}`) : null;
          if (panel && !shared) panel.classList.toggle("is-active", on);
        });
        const src = t.getAttribute("data-emodelhouse-src");
        if (src) {
          const f = root.querySelector<HTMLIFrameElement>("#emodelhouse_viewer iframe");
          if (f && VR_READY) f.src = src;
          // 「전시품목 보기」: 84A → /pages/display?type=84a · 103A → ?type=103a (공식과 같음)
          const scene = /scene_(\w+?)_/.exec(src)?.[1];
          const link = root.querySelector<HTMLAnchorElement>("[data-emodelhouse-display-link]");
          if (link && scene) link.setAttribute("href", `/pages/display?type=${scene}`);
        }
      };
      tabs.forEach((t) => {
        const h = () => select(t);
        t.addEventListener("click", h);
        offs.push(() => t.removeEventListener("click", h));
      });
    });
    // ?tab=84A(평면정보) · ?type=103a(전시품목) — 공식 주소 그대로 쓸 수 있게
    const q = new URLSearchParams(location.search);
    const want = q.get("tab") || q.get("type");
    if (want) {
      const w = CSS.escape(want);
      root.querySelector<HTMLElement>(`[role="tab"][data-type-id="${w}"], [role="tab"][id$="_tab_${CSS.escape(want.toLowerCase())}"]`)?.click();
    }
    root.classList.add("is-ready");
    return () => offs.forEach((f) => f());
  }, [slug]);
  return (
    <SiteShell path={path}>
      <link rel="stylesheet" href={OFFICIAL_PAGES_CSS} precedence="default" />
      <div
        ref={ref}
        className={`page_content off-page off-${slug}`}
        data-official-slug={slug}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: officialHtml(slug) }}
      />
    </SiteShell>
  );
}
