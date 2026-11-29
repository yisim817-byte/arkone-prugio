import { createFileRoute } from "@tanstack/react-router";
import { OfficialMirror } from "@/components/official-mirror";
import { canonicalLinks } from "@/lib/seo-host";

// 작업지시서 34: 공식 홈페이지 /pages/display 와 같은 상세페이지. 본문은 src/official-pages/display.html (고치지 말 것)
export const Route = createFileRoute("/pages/display")({
  component: () => <OfficialMirror slug="display" path="/pages/display" />,
  head: () => ({
    meta: [{ title: "전시품목 | 청라 아크원 푸르지오" }],
    links: canonicalLinks("/pages/display"),
  }),
});
