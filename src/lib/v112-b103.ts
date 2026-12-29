/* A3 /103b 요약 · FAQ. 화면 = FAQPage JSON-LD. */
import { AS_OF, AS_OF_ISO, B103_NOW } from "@/lib/sales-state";

export const V112_B103_TITLE = "청라 아크원 푸르지오 103㎡B | 선착순 분양 · FAQ";
export const V112_B103_DESC = "청라 아크원 푸르지오 103㎡B 선착순 분양. 분양받을 수 있는 동·호는 모델하우스 방문 상담 때 안내합니다.";

export const V112_B103_FAQ: { q: string; a: string }[] = [
  { q: "103㎡B 계약금 등 납부 조건은 언제 안내받나요?", a: "납부 일정과 조건은 모델하우스 방문 상담 때 안내합니다." },
  { q: "103㎡B 동·호는 어떻게 정하나요?", a: "선착순 분양이며, 분양받을 수 있는 동 · 호는 모델하우스 방문 상담 때 안내합니다." },
  { q: "103㎡B와 103㎡A는 무엇이 다른가요?", a: "103㎡B는 201·202·203동 1호 라인, 103㎡A는 2호 라인입니다. 두 타입 모두 선착순으로 분양하고 있습니다." },
  { q: "103㎡B 상담 때 오피스텔도 함께 상담할 수 있나요?", a: "모델하우스 방문예약 후 103㎡B와 오피스텔 상담을 함께 받으실 수 있습니다. 오피스텔 안내는 별도 페이지에 있습니다." },
];

export const V112_B103_HTML =
  `<section class="b103 b103-past" id="b103-past"><h1 class="b103-title">청라 아크원 푸르지오 103㎡B 선착순 분양 안내</h1><p>${B103_NOW}</p>` +
  `<h3 class="b103-h2">분양 현황</h3><ol><li><strong>${AS_OF} 기준</strong> 아파트 잔여 세대 전 타입 선착순 분양 중 — 동·호는 방문 상담 때 안내</li></ol>` +
  `<h3 class="b103-h2">자주 묻는 질문</h3>${V112_B103_FAQ.map((f) => `<h4>Q. ${f.q}</h4><p>A. ${f.a.replace("오피스텔 안내는 별도 페이지에", '오피스텔 안내는 <a href="/pages/officetel">별도 페이지</a>에')}</p>`).join("")}<p class="v112-src">출처: 입주자모집공고(2026.10.22 게시) · 확인 기준일 ${AS_OF_ISO}</p></section>`;
