/* V112 Q2 (그록봇 2026-11-29): A3 홈 역할 블록·FAQ. 화면 문답 = FAQPage JSON-LD 글자 일치.
   ARK-1222-WEBFIX B9·B10·7절: 판매 상태(src/lib/sales-state.ts)에 따라 문구가 갈린다. 12.27부터 「12.26」 구절은 원문에서도 빠진다. */
import { AS_OF, AS_OF_ISO, type AptMode } from "@/lib/sales-state";

const TEL = "1833-3872";

export function v112HomeTitle(apt: AptMode): string {
  return apt === "fcfs"
    ? "청라 아크원 푸르지오 | 103㎡B·오피스텔·상업시설 계약 진행 · 12.26 선착순 예정"
    : "청라 아크원 푸르지오 | 아파트·오피스텔·상업시설 계약 진행";
}

export function v112HomeDesc(apt: AptMode): string {
  const head = apt === "all" ? "청라 아크원 푸르지오 아파트 · 오피스텔 987실 · 상업시설 96개 점포 계약 진행." : "청라 아크원 푸르지오 아파트 103㎡B · 오피스텔 987실 · 상업시설 96개 점포 계약 진행.";
  const apt2 = apt === "fcfs" ? " 84㎡ · 103㎡A는 12.26(토) 선착순 계약 예정." : apt === "consult" ? " 84㎡ · 103㎡A는 계약 상담." : "";
  return `${head}${apt2} 방문고객등록 ${TEL}.`;
}

export function v112HomeFaq(apt: AptMode): { q: string; a: string }[] {
  const faq = [
    {
      q: "지금 계약할 수 있는 상품은 무엇인가요?",
      a:
        apt === "all"
          ? `${AS_OF} 기준 아파트, 오피스텔, 상업시설을 계약할 수 있습니다. 계약 가능한 동 · 호 · 점포는 모델하우스 방문 상담 때 안내합니다.`
          : `${AS_OF} 기준 아파트 103㎡B, 오피스텔, 상업시설을 계약할 수 있습니다. 계약 가능한 동 · 호 · 점포는 모델하우스 방문 상담 때 안내합니다.`,
    },
    { q: "오피스텔은 지금 계약할 수 있나요?", a: "네. 청약통장 없이 계약할 수 있습니다. 계약 가능한 타입 · 호실은 방문 상담 때 안내합니다." },
    {
      q: "아파트 선착순 계약은 언제인가요?",
      a: "84㎡ · 103㎡A는 12.26(토) 선착순 계약이 예정되어 있습니다. 선착순 참여 고객등록을 하시면 담당자가 안내합니다. 일정 · 대상은 사업주체 공지에 따릅니다.",
    },
    { q: "상업시설은 지금 계약할 수 있나요?", a: "네. 아크원 43개 · 피크원 53개, 총 96개 점포의 계약을 진행하고 있습니다. 계약 가능한 점포는 상업시설 관심고객등록 후 담당자가 안내합니다." },
    { q: "모델하우스 방문은 어떻게 하나요?", a: `방문고객등록 후 받으신 문자로 입장합니다. 담당자에게 문자를 보여주시면 스타벅스 커피 쿠폰을 보내드립니다. 문의 ${TEL}.` },
  ];
  // 3번 질문은 12.27부터(또는 스위치 「전 타입」) 내린다.
  return apt === "fcfs" ? faq : faq.filter((_, i) => i !== 2);
}

const STYLE = "<style>.v112{background:#f7f6f2;color:#222;padding:72px 20px 96px;font-family:inherit}.v112 .v112-in{max-width:1080px;margin:0 auto}.v112 h2{font-size:clamp(22px,2.4vw,32px);line-height:1.3;margin:0 0 18px;font-weight:600;letter-spacing:-.02em}.v112 p{font-size:16px;line-height:1.75;margin:0 0 16px}.v112 table{width:100%;border-collapse:collapse;font-size:15px;margin:8px 0 12px}.v112 th,.v112 td{border-top:1px solid #ddd;padding:12px 10px;text-align:left;vertical-align:top}.v112 thead th{background:#eceae3;font-weight:600}.v112 ol{margin:8px 0 16px;padding-left:22px;line-height:1.8}.v112 .v112-faq h3{font-size:17px;margin:22px 0 6px;font-weight:600}.v112 .v112-src{font-size:13px;color:#666;margin-top:18px}.v112 a{color:inherit;text-decoration:underline}@media(max-width:768px){.v112{padding:56px 16px 120px}.v112 table{font-size:14px}.v112 th,.v112 td{padding:10px 6px}}</style>";

function esc(t: string) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

export function v112HomeRoleHtml(apt: AptMode): string {
  const now = apt === "all" ? "아파트 · 오피스텔 987실 · 상업시설 96개 점포" : "아파트 103㎡B · 오피스텔 987실 · 상업시설 96개 점포";
  const items = [`<li><strong>계약 진행 중</strong> ${now}</li>`];
  if (apt === "fcfs") items.push("<li><strong>12.26(토)</strong> 84㎡ · 103㎡A 선착순 계약 예정</li>");
  if (apt === "consult") items.push("<li><strong>계약 상담</strong> 84㎡ · 103㎡A</li>");
  const faq = v112HomeFaq(apt)
    .map((f) => `<h3>Q. ${esc(f.q)}</h3><p>A. ${esc(f.a)}</p>`)
    .join("");
  return (
    `<!-- V112 Q2 역할 블록 · ARK-1222-WEBFIX ${AS_OF_ISO} -->${STYLE}` +
    `<section class="v112" id="v112-role" aria-label="판매 현황"><div class="v112-in"><h2>판매 현황 (${AS_OF} 기준)</h2><ol>${items.join("")}</ol>` +
    `<div class="v112-faq"><h2>자주 묻는 질문</h2>${faq}</div>` +
    `<p class="v112-src">출처: 청약홈 입주자모집공고(2026.10.22 게시) · 분양광고(2026.11.20) · 확인 기준일 ${AS_OF_ISO}</p></div></section>`
  );
}
