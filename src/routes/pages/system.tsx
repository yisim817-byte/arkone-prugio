import { createFileRoute } from "@tanstack/react-router";
import { OfficialMirror } from "@/components/official-mirror";
import { canonicalLinks } from "@/lib/seo-host";

// 작업지시서 34: 공식 홈페이지 /pages/system 와 같은 상세페이지. 본문은 src/official-pages/system.html (고치지 말 것)
export const Route = createFileRoute("/pages/system")({
  component: () => <OfficialMirror slug="system" path="/pages/system" />,
  head: () => ({
    meta: [{ title: "시스템 | 청라 아크원 푸르지오" }],
    links: canonicalLinks("/pages/system"),
  }),
});
