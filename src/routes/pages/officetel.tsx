import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { canonicalLinks } from "@/lib/seo-host";
import { SITE_PHONE, SITE_TEL_HREF } from "@/lib/site-data";
import { OTD_CSS, OtDetail } from "@/components/ot-detail";

// 오피스텔 상세 페이지(상단 배너·메뉴가 모두 이곳으로 온다). 2026-12-03 PM 지시로 기존 안내 본문(일정·자격·공급금액 표, FAQ)은 삭제하고
// 위젯 하나만 둔다. 8타입 평면·면적·동·층별 공급금액·납부일정·유상옵션. 오피스텔 분양광고(2026.11.20) 기준.
// ARK-1222-WEBFIX 7절: 제목·설명
const TITLE = "청라 아크원 푸르지오 오피스텔 | 선착순 분양";
const DESC = "선착순 분양 중. 청약통장 없이 105 · 121 · 136㎡. 타입별 공급금액 · 평면 · 유상옵션 안내.";

export const Route = createFileRoute("/pages/officetel")({
  component: OfficetelPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
    ],
    links: [...canonicalLinks("/pages/officetel"), { rel: "stylesheet", href: OTD_CSS }],
  }),
});

function OfficetelPage() {
  return (
    <SiteShell path="/pages/officetel">
      <div className="page_content">
        <section className="page_container">
          <header style={{ margin: "1.5rem auto", maxWidth: "72rem", padding: "0 1rem" }}>
            <h1>청약통장 없이, 오피스텔 선착순 분양</h1>
            <p style={{ marginTop: "0.75rem" }}>분양받을 수 있는 타입 · 호실은 모델하우스 방문 상담 때 안내합니다.</p>
          </header>
          <OtDetail headerSelector=".header" />

          <p className="plans-link">방문은 방문예약 필수</p>
          <p className="plans-link">
            <Link to="/visit">방문예약 하기</Link>
            {" · "}
            <a href="/register?product=officetel">방문고객등록</a>
            {" · "}
            <a href={SITE_TEL_HREF}>전화 {SITE_PHONE}</a>
          </p>
        </section>
      </div>
    </SiteShell>
  );
}
