/* A3 홈 현황 · 문답. 화면 문답 = FAQPage JSON-LD 글자 일치. ARK-1226-FCFSALL 3절 문구 원장 그대로. */
import { AS_OF, AS_OF_ISO } from "@/lib/sales-state";

export const V112_HOME_TITLE = "청라 아크원 푸르지오 | 아파트 · 오피스텔 · 상업시설 선착순 분양";
export const V112_HOME_DESC = "청라 아크원 푸르지오 아파트 잔여 세대 전 타입 · 오피스텔 · 상업시설 선착순 분양 중. 모델하우스 방문은 방문예약 필수. 1833-3872.";

export const V112_HOME_FAQ: { q: string; a: string }[] = [
  {
    q: "지금 분양받을 수 있는 상품은 무엇인가요?",
    a: "아파트 잔여 세대 전 타입(84㎡A · B · C · D, 103㎡A · B), 오피스텔, 상업시설을 선착순으로 분양하고 있습니다. 분양받을 수 있는 동 · 호 · 점포는 모델하우스 방문 상담 때 안내합니다.",
  },
  {
    q: "선착순 분양은 어떻게 진행하나요?",
    a: "방문예약 후 모델하우스에서 상담하고, 남아 있는 동 · 호를 확인해 계약합니다. 세부 절차는 상담 때 안내합니다.",
  },
  {
    q: "예약 없이 방문할 수 있나요?",
    a: "모델하우스 방문은 방문예약 필수입니다. 홈페이지 방문예약 또는 대표번호 1833-3872로 예약해 주세요.",
  },
];

const STYLE = "<style>.v112{background:#f7f6f2;color:#222;padding:72px 20px 96px;font-family:inherit}.v112 .v112-in{max-width:1080px;margin:0 auto}.v112 h2{font-size:clamp(22px,2.4vw,32px);line-height:1.3;margin:0 0 18px;font-weight:600;letter-spacing:-.02em}.v112 p{font-size:16px;line-height:1.75;margin:0 0 16px}.v112 table{width:100%;border-collapse:collapse;font-size:15px;margin:8px 0 12px}.v112 th,.v112 td{border-top:1px solid #ddd;padding:12px 10px;text-align:left;vertical-align:top}.v112 thead th{background:#eceae3;font-weight:600}.v112 ol{margin:8px 0 16px;padding-left:22px;line-height:1.8}.v112 .v112-faq h3{font-size:17px;margin:22px 0 6px;font-weight:600}.v112 .v112-src{font-size:13px;color:#666;margin-top:18px}.v112 a{color:inherit;text-decoration:underline}@media(max-width:768px){.v112{padding:56px 16px 120px}.v112 table{font-size:14px}.v112 th,.v112 td{padding:10px 6px}}</style>";

export const V112_HOME_HTML =
  `<!-- V112 Q2 역할 블록 · ARK-1226-FCFSALL ${AS_OF_ISO} -->${STYLE}` +
  `<section class="v112" id="v112-role" aria-label="분양 현황"><div class="v112-in"><h2>${AS_OF} 기준 분양 현황</h2><ol>` +
  `<li><strong>아파트</strong> 84㎡A · B · C · D · 103㎡A · B<br>잔여 세대 선착순 분양 중</li>` +
  `<li><strong>오피스텔</strong> 105 · 121 · 136㎡ · 총 987실<br>선착순 분양 중</li>` +
  `<li><strong>상업시설</strong> 아크원 · 피크원 · 총 96개 점포<br>선착순 분양 중</li></ol>` +
  `<div class="v112-faq"><h2>자주 묻는 질문</h2>${V112_HOME_FAQ.map((f) => `<h3>Q. ${f.q}</h3><p>A. ${f.a}</p>`).join("")}</div>` +
  `<p class="v112-src">출처: 청약홈 입주자모집공고(2026.10.22 게시) · 분양광고(2026.11.20) · 확인 기준일 ${AS_OF_ISO}</p></div></section>`;
