import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { VisitForm } from "@/components/visit-form";
import { canonicalLinks, tx } from "@/lib/seo-host";
import { META } from "@/lib/i18n/en";
import { SITE_PHONE, SITE_TEL_HREF } from "@/lib/site-data";

// 작업지시서 13 · 4장: 모델하우스 방문예약 전용 페이지(사전고객등록과 분리).
export const Route = createFileRoute("/visit")({
  component: VisitPage,
  head: () => ({
    meta: [
      { title: tx("모델하우스 방문예약 | 청라 아크원 푸르지오", META.visit.title) },
      { name: "description", content: tx("청라 아크원 푸르지오 모델하우스(견본주택) 방문예약. 방문 희망 날짜를 남겨 주시면 담당자가 확인 후 방문 시간을 전화로 안내해 드립니다.", META.visit.desc) },
    ],
    links: canonicalLinks("/visit"),
  }),
});

function VisitPage() {
  return (
    <SiteShell path="/visit">
      <div className="page_content">
        <section className="page_container register-layout">
          <aside className="register-layout__summary" aria-label={tx("견본주택 안내", "Model house")}>
            <p>{tx("모델하우스 방문예약", "Model house visit request")}</p>
            <p>{tx("사전고객등록·방문예약 후 모델하우스 방문 시 스타벅스 커피 쿠폰 증정", "A Starbucks coffee coupon when you visit the model house after pre-registration and a visit booking")}</p>
            <p>{tx("견본주택 위치 · 오시는길 약도 참고 · 별도 공지 시까지 운영", "Model house · see the map on the directions page · open until further notice")}</p>
            <p>{tx("전화 예약", "Call")} <a href={SITE_TEL_HREF}>{SITE_PHONE}</a></p>
            <div className="register-layout__schedule">
              <h2>{tx("지금 계약 가능", "Application schedule")}</h2>
              <p>아파트 103㎡B · 오피스텔 987실 · 상업시설 96개 점포</p>
              <p>계약 가능한 동 · 호 · 호실 · 점포는 모델하우스 방문 상담 때 안내합니다.</p>
            </div>
          </aside>
          <VisitForm />
        </section>
      </div>
    </SiteShell>
  );
}
