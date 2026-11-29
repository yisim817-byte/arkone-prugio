import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { canonicalLinks, faqJsonLd } from "@/lib/seo-host";
import { V112_B103_DESC, V112_B103_FAQ, V112_B103_HTML, V112_B103_TITLE } from "@/lib/v112-b103";

const V112_B103 = { __html: V112_B103_HTML };

import { B103Now } from "@/components/b103-now";
// 작업지시서 17 (2026-11-13): 103㎡B 선착순 공급 참여의향서 접수 안내. 주소는 7개 도메인 공통 /103b.
export const Route = createFileRoute("/103b")({
  component: B103Page,
  head: () => ({
    meta: [
      { title: V112_B103_TITLE },
      {
        name: "description",
        content: V112_B103_DESC,
      },
    ],
    links: [...canonicalLinks("/103b"), { rel: "stylesheet", href: "/b103.css" }],
    scripts: faqJsonLd([...V112_B103_FAQ], "/103b"),
  }),
});

function B103Page() {
  return (
    <SiteShell path="/103b">
      <div className="page_content">
        {/* 작업지시서 35: 지금 안내. 아래 11.28 참여의향서 안내는 지난 안내로 그대로 둔다 */}
        <div style={{ maxWidth: 1080, margin: "0 auto", padding: "0 20px", boxSizing: "border-box" }}><B103Now /></div>
        <div style={{ maxWidth: 1080, margin: "0 auto", padding: "0 20px", boxSizing: "border-box" }} dangerouslySetInnerHTML={V112_B103} />
      </div>
    </SiteShell>
  );
}
