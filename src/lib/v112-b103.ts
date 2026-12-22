/* V112 Q4 (그록봇 2026-11-29): A3 /103b 요약·타임라인·FAQ. 화면 = FAQPage JSON-LD.
   ARK-1222-WEBFIX C4: 「103㎡B 지금 계약 가능」 · 기준일 2026.12.22 · 12.27부터 「12.26」 구절은 빠진다. */
import { AS_OF, AS_OF_ISO, B103_NOW, type AptMode } from "@/lib/sales-state";

export const V112_B103_TITLE = "청라 아크원 푸르지오 103㎡B 계약 현황 | 지금 계약 가능·FAQ";
export const V112_B103_DESC = `청라 아크원 푸르지오 103㎡B 계약 현황. ${AS_OF} 기준 지금 계약 가능, 동·호는 방문 상담 안내.`;

export function v112B103Faq(apt: AptMode): { q: string; a: string }[] {
  const ab =
    apt === "fcfs"
      ? "103㎡B는 201·202·203동 1호 라인으로 지금 계약할 수 있고, 103㎡A는 12.26(토) 선착순 계약 예정 타입에 포함되어 있습니다."
      : apt === "all"
        ? "103㎡B는 201·202·203동 1호 라인, 103㎡A는 2호 라인입니다. 두 타입 모두 지금 계약할 수 있습니다."
        : "103㎡B는 201·202·203동 1호 라인으로 지금 계약할 수 있고, 103㎡A는 계약 상담을 진행합니다.";
  return [
    { q: "103㎡B 계약금 등 납부 조건은 언제 안내받나요?", a: "납부 일정과 조건은 모델하우스 방문 상담 때 안내합니다." },
    { q: "103㎡B 동·호는 어떻게 정하나요?", a: `계약 가능한 동 · 호는 방문 상담 때 안내합니다(${AS_OF} 기준).` },
    { q: "103㎡B와 103㎡A는 무엇이 다른가요?", a: ab },
    { q: "103㎡B 상담 때 오피스텔도 함께 상담할 수 있나요?", a: "모델하우스 방문예약 후 103㎡B 계약 상담과 오피스텔 계약 상담을 받으실 수 있습니다. 오피스텔 안내는 별도 페이지에 있습니다." },
  ];
}

export function v112B103Html(apt: AptMode): string {
  const faq = v112B103Faq(apt)
    .map((f) => `<h4>Q. ${f.q}</h4><p>A. ${f.a.replace("오피스텔 안내는 별도 페이지에", '오피스텔 안내는 <a href="/pages/officetel">별도 페이지</a>에')}</p>`)
    .join("");
  const fc = apt === "fcfs" ? "<li><strong>12.26(토)</strong> 84㎡·103㎡A 선착순 계약 예정</li>" : "";
  return (
    `<section class="b103 b103-past" id="b103-past"><h1 class="b103-title">청라 아크원 푸르지오 103㎡B 계약 현황과 일정</h1><p>${B103_NOW}</p>` +
    `<h3 class="b103-h2">103㎡B가 전체 일정에서 어디쯤인가</h3><ol><li><strong>11.22~24</strong> 아파트 정당계약 진행됨(종료)</li><li><strong>${AS_OF} 기준</strong> 103㎡B 지금 계약 가능 — 동·호는 방문 상담 때 안내</li>${fc}</ol>` +
    `<h3 class="b103-h2">자주 묻는 질문</h3>${faq}<p class="v112-src">출처: 입주자모집공고(2026.10.22 게시) · 확인 기준일 ${AS_OF_ISO}</p></section>`
  );
}
