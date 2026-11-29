import { createFileRoute } from "@tanstack/react-router";
import { OfficialMirror } from "@/components/official-mirror";
import { canonicalLinks } from "@/lib/seo-host";

// 작업지시서 34: 공식 홈페이지 /pages/internetinfo 와 같은 상세페이지. 본문은 src/official-pages/internetinfo.html (고치지 말 것)
export const Route = createFileRoute("/pages/internetinfo")({
  component: () => <OfficialMirror slug="internetinfo" path="/pages/internetinfo" />,
  head: () => ({
    meta: [{ title: "인터넷 청약 안내 | 청라 아크원 푸르지오" }],
    links: canonicalLinks("/pages/internetinfo"),
  }),
});
