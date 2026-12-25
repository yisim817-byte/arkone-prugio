import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { canonicalLinks, isEnHost, isKrHost, KR_ORIGIN, LEGACY_ORIGIN, EN_ORIGIN } from "@/lib/seo-host";
import { SITE_PHONE, SITE_TEL_HREF } from "@/lib/site-data";
import { AS_OF, AS_OF_ISO, OT_NOW, aptMode } from "@/lib/sales-state";

const TITLE = "청라 아크원 푸르지오 아파트 vs 오피스텔 비교 | 가격·면적·청약자격·전매·중도금";
const DESC =
  "청라 아크원 푸르지오 아파트와 오피스텔을 공급금액·전용면적·청약자격·일정으로 비교한 허브 페이지입니다(" + AS_OF + " 기준).";
const LEAD =
  "청라 아크원 푸르지오는 한 단지 안에 아파트 868세대와 오피스텔 987실을 함께 공급합니다. 두 상품의 공급금액·넓이·청약자격·전매·중도금 조건을 공고 원문 기준으로 나란히 정리했습니다.";

// ARK-1222-WEBFIX C2: 맨 아래 현황 줄은 판매 상태(날짜·스위치)에 따라 만든다.
function rows(): ReadonlyArray<readonly [string, string, string]> { const apt = aptMode(); return [
  ["규모", "868세대 · 최고 44층", "987실 · 3개 동(301~303동) · 최고 49층"],
  ["타입(전용)", "84㎡ 4개 타입(84A~84D) · 103㎡ 2개 타입(103A·103B)", "105㎡ 423실 · 121㎡ 282실 · 136㎡ 282실"],
  ["가장 넓은/좁은 전용", "최대 103.99㎡(103B)", "최소 105.85㎡(105OA)"],
  ["공급금액", "84㎡ 8억 3,780만~9억 2,070만원 · 103㎡ 10억 8,880만~11억 7,100만원 (발코니 확장비·옵션 별도)", "7억 7,140만~14억 500만원 (부가세 포함, 옵션 별도) · 105㎡ 7억 7,140만~10억 4,350만 · 121㎡ 9억 2,280만~12억 3,690만 · 136㎡ 10억 8,600만~14억 500만"],
  ["전용률(전용÷계약면적)", "44.9~45.3%", "47.7~48.4%"],
  ["주차", "세대당 약 1.60대", "실당 약 1.72대"],
  ["청약자격", "청약통장 필요(1순위 12개월 + 예치금), 인천 거주자 50% 우선", "청약통장·거주지역 무관, 만 19세 이상, 타입별 1건씩"],
  ["당첨자 선정", "가점제·추첨제(84㎡ 가점 40%·추첨 60%, 103㎡ 추첨 100%)", "한국부동산원 무작위 전산추첨"],
  ["전매", "소유권이전등기일까지 제한(최대 3년) · 재당첨 제한 10년", "전매제한 미적용(사용승인 전 2명 이상에게 전매 불가 · 분양광고 기준)"],
  ["계약금", "5% (1차 1,000만원 계약 시 · 2차 30일 이내)", "5% (1차 1,000만원 계약 시 · 2차 30일 이내)"],
  ["중도금", "60% · 이자후불제 조건 융자알선 예정", "60% · 무이자 조건 융자알선 예정(대출 개시일~최초 입주개시일 전일)"],
  ["잔금", "35% (입주 시)", "35% (입주 지정일)"],
  ["입주 예정", "2031년 8월 예정", "2031년 8월 예정"],
  ["취득세", "주택 취득세율 적용(보유 주택 수·금액 구간별로 다름)", "4.6%(취득세·지방교육세·농어촌특별세 포함)"],
  ["커뮤니티", "일부 부대복리시설은 아파트·오피스텔 공동 사용", "같음"],
  [`${AS_OF} 기준`, apt === "fcfs" ? "103㎡B 지금 계약 가능 · 84㎡·103㎡A 12.26(토) 선착순 계약 예정" : apt === "all" ? "지금 계약 가능" : "103㎡B 지금 계약 가능 · 84㎡·103㎡A 계약 상담", "지금 계약 가능 · 계약 가능한 타입 · 호실은 방문 상담 때 안내"],
]; }

function faq(): ReadonlyArray<{ q: string; a: string }> { const apt = aptMode(); return [
  {
    q: "아파트와 오피스텔 중 어느 쪽 전용면적이 더 넓나요?",
    a: "오피스텔 가장 작은 타입(105OA, 전용 105.85㎡)이 아파트 가장 큰 타입(103B, 전용 103.99㎡)보다 넓습니다. 전용률은 오피스텔 47.7~48.4%, 아파트 44.9~45.3%입니다(공고 면적표 기준 계산).",
  },
  {
    q: "오피스텔 계약에 청약통장이 필요한가요?",
    a: `필요하지 않습니다. 만 19세 이상이면 거주지역과 관계없이 계약할 수 있습니다. ${OT_NOW}`,
  },
  {
    q: "전매제한은 어떻게 다른가요?",
    a: "아파트는 소유권이전등기일까지(최대 3년) 전매가 제한됩니다. 오피스텔은 분양광고 기준 전매제한 기간이 없으며, 전매는 사업주체 동의를 받아 권리의무승계 방식으로 합니다. 관련 법령이 바뀌면 달라질 수 있습니다.",
  },
  {
    q: "중도금 조건은 어떻게 되나요?",
    a: "둘 다 중도금 60%를 융자알선할 예정입니다. 아파트는 이자후불제, 오피스텔은 무이자 조건입니다. 정부 정책·금융권 사정에 따라 변경될 수 있고 대출 가능 여부는 금융기관 심사로 결정됩니다.",
  },
  {
    q: "지금 아파트는 어떤 방법으로 계약할 수 있나요?",
    a:
      apt === "fcfs"
        ? `${AS_OF} 기준 103㎡B는 지금 계약할 수 있으며, 84㎡·103㎡A는 12.26(토) 선착순 계약이 예정되어 있습니다. 문의는 1833-3872로 해 주세요.`
        : apt === "all"
          ? `${AS_OF} 기준 아파트는 지금 계약할 수 있습니다. 계약 가능한 동 · 호는 방문 상담 때 안내합니다. 문의는 1833-3872로 해 주세요.`
          : `${AS_OF} 기준 103㎡B는 지금 계약할 수 있으며, 84㎡·103㎡A는 계약 상담을 진행합니다. 문의는 1833-3872로 해 주세요.`,
  },
]; }

export const Route = createFileRoute("/compare")({
  component: ComparePage,
  head: () => {
    const origin = isEnHost() ? EN_ORIGIN : isKrHost() ? KR_ORIGIN : LEGACY_ORIGIN;
    const url = `${origin}/compare`;
    const graph = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          name: TITLE,
          description: DESC,
          url,
          inLanguage: "ko-KR",
          dateModified: AS_OF_ISO,
          breadcrumb: { "@id": `${url}#breadcrumb` },
        },
        {
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          isPartOf: { "@id": `${url}#webpage` },
          mainEntity: faq().map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        },
      ],
    };
    return {
      meta: [
        { title: TITLE },
        { name: "description", content: DESC },
      ],
      links: canonicalLinks("/compare"),
      scripts: [{ type: "application/ld+json", children: JSON.stringify(graph) }],
    };
  },
});

function ComparePage() {
  return (
    <SiteShell path="/compare">
      <article className="cmp">
        <h1>청라 아크원 푸르지오 아파트 vs 오피스텔 비교</h1>
        <p className="cmp-lead">{LEAD}</p>

        <h2>한눈에 비교</h2>
        <div className="cmp-scroll">
          <table className="cmp-table">
            <thead>
              <tr>
                <th scope="col">항목</th>
                <th scope="col">아파트</th>
                <th scope="col">오피스텔</th>
              </tr>
            </thead>
            <tbody>
              {rows().map(([item, apt, ot]) => (
                <tr key={item}>
                  <th scope="row">{item}</th>
                  <td>{apt}</td>
                  <td>{ot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>같은 2층이면 얼마나 다를까</h2>
        <div className="cmp-ex">
          <p>아파트 103㎡B 201동 1호 2층 11억 950만원 / 오피스텔 105㎡OA 301동 3호 2층 7억 7,140만원 → 차이 3억 3,810만원</p>
          <p>아파트 103㎡와 오피스텔 105㎡를 같은 층끼리 비교하면 차이는 1억 6,100만~3억 3,810만원입니다(층·호실별로 다름).</p>
          <small>특정 호실끼리 비교한 예시이며 실제 공급금액은 타입·층·호실별로 다릅니다.</small>
        </div>

        <h2>고를 때 확인할 것</h2>
        <ul className="cmp-check">
          <li>청약통장이 없거나 거주지 요건이 맞지 않으면 → <Link to="/pages/officetel">오피스텔 계약 안내</Link>를 확인하세요.</li>
          <li>103㎡B를 찾고 있다면 → 지금 계약이 진행 중이니 방문예약 후 계약 가능 동·호를 상담하세요.</li>
          <li>세금·주택 수는 보유 현황과 사용 용도에 따라 달라지므로 계약 전에 세무 전문가와 확인하세요.</li>
        </ul>

        <div className="cmp-cta">
          <Link className="cmp-btn cmp-btn--solid" to="/visit">방문고객등록 하기</Link>
          <a className="cmp-btn cmp-btn--line" href={SITE_TEL_HREF}>분양문의 {SITE_PHONE}</a>
        </div>

        <h2>자주 묻는 질문</h2>
        <div className="cmp-faq">
          {faq().map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>

        <p className="cmp-fine">※ 아파트는 입주자모집공고(2026.10.22), 오피스텔은 분양광고(2026.11.20) 기준이며 최종 내용은 공고 원문과 공급계약서가 우선합니다. ※ 전용률·주차는 공고 면적표와 주차 대수로 계산한 값입니다. 조망은 동·라인·층별로 다릅니다. ※ 중도금 조건은 정부 정책·금융권 사정에 따라 변경될 수 있으며 대출 가능 여부는 금융기관 심사로 결정됩니다. ※ 취득세 등 세금은 개인별로 다르며 이 페이지는 세무 자문이 아닙니다.</p>
        <p className="cmp-fine">출처: 청약홈 입주자모집공고(2026.10.22 게시) · 분양광고(2026.11.20) · 확인 기준일 {AS_OF_ISO}</p>
      </article>
    </SiteShell>
  );
}
