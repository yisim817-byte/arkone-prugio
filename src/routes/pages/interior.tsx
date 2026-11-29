import { createFileRoute } from "@tanstack/react-router";
import { OfficialMirror } from "@/components/official-mirror";
import { canonicalLinks } from "@/lib/seo-host";

// 작업지시서 34: 공식 홈페이지 /pages/interior 와 같은 상세페이지. 본문은 src/official-pages/interior.html (고치지 말 것)
export const Route = createFileRoute("/pages/interior")({
  component: () => <OfficialMirror slug="interior" path="/pages/interior" />,
  head: () => ({
    meta: [{ title: "인테리어 | 청라 아크원 푸르지오" }],
    links: canonicalLinks("/pages/interior"),
  }),
});
