import { createFileRoute } from "@tanstack/react-router";
import { OfficialMirror } from "@/components/official-mirror";
import { canonicalLinks } from "@/lib/seo-host";

// 작업지시서 34: 공식 홈페이지 /pages/docnormal_apt 와 같은 상세페이지. 본문은 src/official-pages/docnormal_apt.html (고치지 말 것)
export const Route = createFileRoute("/pages/docnormal_apt")({
  component: () => <OfficialMirror slug="docnormal_apt" path="/pages/docnormal_apt" />,
  head: () => ({
    meta: [{ title: "서류제출안내(일반공급) | 청라 아크원 푸르지오" }],
    links: canonicalLinks("/pages/docnormal_apt"),
  }),
});
