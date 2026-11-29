import { createFileRoute } from "@tanstack/react-router";
import { OfficialMirror } from "@/components/official-mirror";
import { canonicalLinks } from "@/lib/seo-host";

// 작업지시서 34: 공식 홈페이지 /pages/contract_apt 와 같은 상세페이지. 본문은 src/official-pages/contract_apt.html (고치지 말 것)
export const Route = createFileRoute("/pages/contract_apt")({
  component: () => <OfficialMirror slug="contract_apt" path="/pages/contract_apt" />,
  head: () => ({
    meta: [{ title: "계약안내문 | 청라 아크원 푸르지오" }],
    links: canonicalLinks("/pages/contract_apt"),
  }),
});
