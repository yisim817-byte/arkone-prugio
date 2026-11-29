import { createFileRoute } from "@tanstack/react-router";
import { OfficialMirror } from "@/components/official-mirror";
import { canonicalLinks } from "@/lib/seo-host";

// 작업지시서 34: 공식 홈페이지 /pages/comm_results 와 같은 상세페이지. 본문은 src/official-pages/comm_results.html (고치지 말 것)
export const Route = createFileRoute("/pages/comm_results")({
  component: () => <OfficialMirror slug="comm_results" path="/pages/comm_results" />,
  head: () => ({
    meta: [{ title: "이동통신설비 협의결과서 | 청라 아크원 푸르지오" }],
    links: canonicalLinks("/pages/comm_results"),
  }),
});
