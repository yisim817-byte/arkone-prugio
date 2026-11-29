import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { canonicalLinks, faqJsonLd } from "@/lib/seo-host";
import { SITE_PHONE } from "@/lib/site-data";
import { B103Notice, B103_FAQ } from "@/components/b103-notice";

import { B103Now } from "@/components/b103-now";
// 작업지시서 17 (2026-11-13): 103㎡B 선착순 공급 참여의향서 접수 안내. 주소는 7개 도메인 공통 /103b.
export const Route = createFileRoute("/103b")({
  component: B103Page,
  head: () => ({
    meta: [
      { title: "청라 아크원 푸르지오 103㎡B 계약 안내 | 지금 계약 가능" },
      {
        name: "description",
        content:
          "청라 아크원 푸르지오 103㎡B는 지금 계약할 수 있습니다. 공급금액 10억 8,880만~11억 6,340만원(입주자모집공고 기준), 201·202·203동 1호 124세대. 계약 가능한 동·호는 모델하우스 방문 상담 때 안내합니다. 분양문의 1833-3872.",
      },
    ],
    links: [...canonicalLinks("/103b"), { rel: "stylesheet", href: "/b103.css" }],
    scripts: faqJsonLd([...B103_FAQ], "/103b"),
  }),
});

function B103Page() {
  return (
    <SiteShell path="/103b">
      <div className="page_content">
        {/* 작업지시서 35: 지금 안내. 아래 11.28 참여의향서 안내는 지난 안내로 그대로 둔다 */}
        <div style={{ maxWidth: 1080, margin: "0 auto", padding: "0 20px", boxSizing: "border-box" }}><B103Now /></div>
        <B103Notice phone={SITE_PHONE} plansHref="/pages/plans" contactHref="/pages/contact" visitHref="/visit" />
      </div>
    </SiteShell>
  );
}
