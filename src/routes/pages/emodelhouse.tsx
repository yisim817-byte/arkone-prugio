import { createFileRoute, redirect } from "@tanstack/react-router";
import { OfficialMirror } from "@/components/official-mirror";
import { canonicalLinks } from "@/lib/seo-host";
import { VR_READY } from "@/lib/vr";

// 작업지시서 34: 공식 홈페이지 /pages/emodelhouse 와 같은 상세페이지. 본문은 src/official-pages/emodelhouse.html (고치지 말 것)
export const Route = createFileRoute("/pages/emodelhouse")({
  beforeLoad: () => { if (!VR_READY) throw redirect({ to: "/pages/unit", replace: true }); },
  component: () => <OfficialMirror slug="emodelhouse" path="/pages/emodelhouse" />,
  head: () => ({
    meta: [{ title: "E-모델하우스 | 청라 아크원 푸르지오" }],
    links: canonicalLinks("/pages/emodelhouse"),
  }),
});
