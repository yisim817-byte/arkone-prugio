import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { NoticePrice } from "@/components/notice-sections";
import { AllTypePlans } from "@/components/all-type-plans";
import { canonicalLinks, tx } from "@/lib/seo-host";
import { META } from "@/lib/i18n/en";

// PM 지시(2026-10-22): 평면도·공급금액을 메뉴에서 바로 찾을 수 있게 전용 페이지로 모은다(내용은 /pages/compare·/pages/schedule 와 같은 컴포넌트).
export const Route = createFileRoute("/pages/plans")({
  component: PlansPage,
  head: () => ({
    meta: [
      { title: tx("청라 아크원 푸르지오 아파트 분양가·평면도 | 84㎡·103㎡ 6개 타입", META.plans.title) },
      { name: "description", content: tx("청라 아크원 푸르지오 아파트 868세대 분양가. 84㎡A·B·C·D 8억 3,780만~9억 2,070만원, 103㎡A·B 10억 8,880만~11억 7,100만원과 타입별 평면도, 발코니 확장비(입주자모집공고 기준).", META.plans.desc) },
    ],
    links: canonicalLinks("/pages/plans"),
  }),
});

function PlansPage() {
  return (
    <SiteShell path="/pages/plans">
      <div className="page_content">
        <section className="page_container plans-page">
          <h1 className="page-h1">청라 아크원 푸르지오 아파트 분양가·평면도</h1>
          <AllTypePlans />
          <div id="supply">
            <NoticePrice />
          </div>
          <p className="plans-page__more">
            주택형별 면적은 <Link to="/compare">아파트·오피스텔 비교</Link>, 청약 일정은 <Link to="/pages/schedule">분양 일정·청약 안내</Link>에서 볼 수 있습니다.
          </p>
          <p className="plans-page__more">
            아파트 잔여 세대 전 타입 선착순 분양 중입니다. 103㎡B 상세는 <Link to="/103b">103㎡B 안내</Link>에서 볼 수 있습니다.
          </p>
        </section>
      </div>
    </SiteShell>
  );
}
