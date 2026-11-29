import { createFileRoute } from "@tanstack/react-router";
import { OfficialMirror } from "@/components/official-mirror";
import { canonicalLinks } from "@/lib/seo-host";

// 작업지시서 34: 공식 홈페이지 /pages/docspecial_apt 와 같은 상세페이지. 본문은 src/official-pages/docspecial_apt.html (고치지 말 것)
export const Route = createFileRoute("/pages/docspecial_apt")({
  component: () => <OfficialMirror slug="docspecial_apt" path="/pages/docspecial_apt" />,
  head: () => ({
    meta: [{ title: "서류제출안내(특별공급) | 청라 아크원 푸르지오" }],
    links: canonicalLinks("/pages/docspecial_apt"),
  }),
});
