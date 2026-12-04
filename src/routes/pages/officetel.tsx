import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { canonicalLinks } from "@/lib/seo-host";
import { SITE_PHONE, SITE_TEL_HREF } from "@/lib/site-data";
import { OTD_CSS, OtDetail } from "@/components/ot-detail";

// 오피스텔 상세 페이지(상단 배너·메뉴가 모두 이곳으로 온다). 2026-12-03 PM 지시로 기존 안내 본문(일정·자격·공급금액 표, FAQ)은 삭제하고
// 위젯 하나만 둔다. 8타입 평면·면적·동·층별 공급금액·납부일정·유상옵션. 오피스텔 분양광고(2026.11.20) 기준.
const TITLE = "청라 아크원 푸르지오 오피스텔 | 타입별 공급금액·평면·옵션";
const DESC =
  "청라 아크원 푸르지오 오피스텔 987실 8개 타입. 전용 105·121·136㎡ 평면, 동·층별 공급금액, 납부일정, 유상옵션. 청약 12.7(월) 09:00~17:30.";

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
            <h1>청라 아크원 푸르지오 오피스텔 청약 일정과 타입별 공급금액</h1>
            <p>2026년 12월 7일 인터넷 청약은 오전 9시부터 오후 5시 30분까지입니다. 당첨자 발표는 12월 11일 오후 4시 이후이며, 계약 일정은 12월 12~13일입니다.</p>
            <p><a href="https://www.arkone-prugio.com/pages/gonggo_ot">사업주체 오피스텔 정정 분양광고</a> · <Link to="/pages/schedule">전체 분양 일정</Link></p>
          </header>
          <OtDetail headerSelector=".header" />

          <p className="plans-link">
            <Link to="/visit">방문 예약</Link>
            {" · "}
            <a href="/register?product=officetel">오피스텔 상담 등록</a>
            {" · "}
            <a href={SITE_TEL_HREF}>전화 {SITE_PHONE}</a>
          </p>
        </section>
      </div>
    </SiteShell>
  );
}
