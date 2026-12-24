import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { FCFS_CSS, FcfsRegister } from "@/components/fcfs-register";
import { canonicalLinks } from "@/lib/seo-host";
import { aptMode } from "@/lib/sales-state";

// PM 지시(2026-12-04): 아파트 사전고객등록을 없애고 「아파트 선착순 참여 고객등록」(이름·휴대전화)으로 바꾼다.
// 팝업·상단 바·옛 /register?product=apt 주소가 모두 이곳으로 온다.
export const Route = createFileRoute("/fcfs")({
  component: FcfsPage,
  head: () => ({
    meta: [
      { title: "아파트 선착순 참여 고객등록 | 청라 아크원 푸르지오" },
      { name: "description", content: (aptMode() === "fcfs" ? "청라 아크원 푸르지오 아파트 12.26(토) 선착순 계약 예정. " : "청라 아크원 푸르지오 아파트 선착순 참여 고객등록. ") + "이름과 휴대전화만 남기시면 담당자가 배정되고 등록 확인 문자를 보내 드립니다." },
    ],
    links: [...canonicalLinks("/fcfs"), { rel: "stylesheet", href: FCFS_CSS }],
  }),
});

function FcfsPage() {
  return (
    <SiteShell path="/fcfs">
      <div className="page_content">
        <section className="page_container">
          {/* 12.27(한국시간)부터 위젯의 「12.26(토) 선착순 계약 예정」 줄만 숨긴다. 폼은 그대로 */}
          {aptMode() === "fcfs" ? null : <style>{".fcfs__date{display:none!important}"}</style>}
          <FcfsRegister />
        </section>
      </div>
    </SiteShell>
  );
}
