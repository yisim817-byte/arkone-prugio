import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { breadcrumbJsonLd, canonicalLinks, faqJsonLd } from "@/lib/seo-host";
import { SITE_PHONE, SITE_TEL_HREF } from "@/lib/site-data";
import { CMD_CSS, CmDetail } from "@/components/cm-detail";
import { CM_PAGE_FAQ, CommercialGuide } from "@/components/product-guide";

// 상업시설(근린생활시설) 상세. 헤더·전체메뉴 '근린생활시설' 버튼이 이곳으로 온다.
// 청라 피크원(B1)·아크원(M5) 푸르지오 근린생활시설 96개 점포 배치·면적·분양가. 면적·가격표(2026.12.02) 기준.
const TITLE = "청라 아크원 푸르지오 상가 분양가 | 상업시설 점포별 면적·배치";
const DESC =
  "청라 아크원 푸르지오 상업시설 43개 점포 분양가 1억 200만~6억 6,600만원(부가세 포함). 피크원 53개 점포까지 층별 배치와 전용·계약면적을 정리했습니다.";

export const Route = createFileRoute("/pages/commercial")({
  component: CommercialPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
    ],
    links: [...canonicalLinks("/pages/commercial"), { rel: "stylesheet", href: CMD_CSS }],
    scripts: [...faqJsonLd(CM_PAGE_FAQ, "/pages/commercial"), breadcrumbJsonLd("상업시설", "/pages/commercial")],
  }),
});

function CommercialPage() {
  return (
    <SiteShell path="/pages/commercial">
      <div className="page_content">
        <section className="page_container">
          <header style={{ margin: "1.5rem auto", maxWidth: "72rem", padding: "0 1rem" }}>
            <h1>청라 아크원 푸르지오 · 피크원 상업시설 선착순 분양</h1>
            <p style={{ marginTop: "0.75rem" }}>분양받을 수 있는 점포는 모델하우스 방문 상담 때 안내합니다.</p>
          </header>
          <CmDetail headerSelector=".header" />
          <CommercialGuide />

          <p className="plans-link">방문은 방문예약 필수</p>
          <p className="plans-link">
            <Link to="/visit">방문예약 하기</Link>
            {" · "}
            <a href="/register?product=commercial">방문고객등록</a>
            {" · "}
            <a href={SITE_TEL_HREF}>전화 {SITE_PHONE}</a>
          </p>
        </section>
      </div>
    </SiteShell>
  );
}
