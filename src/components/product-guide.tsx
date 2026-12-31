import { Link } from "@tanstack/react-router";
import { Block, Table } from "@/components/notice-sections";
import type { GuideFaq } from "@/components/seo-guide";
import { CM_FLOORS, CM_UNITS, OT_FLOORS, OT_TYPES } from "@/lib/product-facts";

// 오피스텔·상업시설 페이지의 서버 렌더 본문. 위젯(otd.js·cmd.js)은 브라우저에서만 그려져 검색엔진이 못 읽으므로
// 같은 금액을 표와 질문·답변으로 HTML에 둔다. 숫자는 product-facts.ts 에서만 가져온다.
const QA_HOME = "https://www.xn--oi2bj1bg5twzasy72kx8fj1ipxj.site";

export const OT_PAGE_FAQ: GuideFaq[] = [
  { q: "청라 아크원 푸르지오 오피스텔 분양가는 얼마인가요?", a: "7억 7,140만원부터 14억 500만원까지입니다. 전용 105㎡는 7억 7,140만~10억 4,350만원, 121㎡는 9억 2,280만~12억 3,690만원, 136㎡는 10억 8,600만~14억 500만원입니다. 부가가치세가 포함된 금액이며 유상옵션은 별도입니다." },
  { q: "같은 타입인데 분양가가 다른 이유는 무엇인가요?", a: "공급금액이 타입·향·층별로 다르게 정해져 있기 때문입니다. 예를 들어 105OA는 2층 7억 7,140만원, 10층 9억 1,290만원, 49층 9억 8,890만원입니다. 105OB와 121OB는 같은 층이라도 301동이 302·303동보다 높습니다." },
  { q: "오피스텔은 몇 호실이고 어떤 타입이 있나요?", a: "301·302·303동 3개 동, 모두 987실입니다. 전용 105㎡ 4개 타입 423실, 121㎡ 2개 타입 282실, 136㎡ 2개 타입 282실로 나뉩니다. 2~19층과 21~49층에 있고 20층은 피난안전층이라 호실이 없습니다." },
  { q: "오피스텔 계약에 청약통장이 필요한가요?", a: "필요하지 않습니다. 거주지역이나 청약통장 가입 여부와 관계없이 분양받을 수 있습니다. 지금 분양받을 수 있는 타입과 호실은 모델하우스 방문 상담 때 안내합니다." },
  { q: "계약금과 중도금은 어떻게 나눠 내나요?", a: "분양광고 기준으로 계약금 5%, 중도금 60%, 잔금 35%입니다. 계약금은 1차 1,000만원을 계약할 때 내고 나머지는 30일 이내에 냅니다. 중도금은 10%씩 6회이며 무이자 조건 융자알선이 예정되어 있습니다. 대출 가능 여부는 금융기관 심사로 정해집니다." },
  { q: "오피스텔 입주는 언제인가요?", a: "2031년 8월 예정입니다. 공정에 따라 바뀔 수 있으며 확정된 입주일은 사업주체가 따로 알립니다." },
];

export const CM_PAGE_FAQ: GuideFaq[] = [
  { q: "청라 아크원 푸르지오 상가 분양가는 얼마인가요?", a: "부가가치세를 포함해 아크원 1층은 3억 2,200만~6억 6,600만원, 2층은 1억 200만~2억 8,500만원입니다. 바로 옆 피크원은 1층 3억 1,600만~5억 6,000만원, 2층 1억 4,400만~2억 8,500만원입니다. 2026.12.02 면적·가격표 기준입니다." },
  { q: "아크원 상가와 피크원 상가는 어떻게 다른가요?", a: "블록이 다른 별개 사업입니다. 아크원은 M5블록에 43개 점포(1층 18개, 2층 25개), 피크원은 B1블록에 53개 점포(1층 29개, 2층 24개)가 있습니다. 두 곳을 합쳐 96개입니다." },
  { q: "점포 크기는 어느 정도인가요?", a: "아크원 점포의 전용면적은 1층 32.41~84.06㎡, 2층 25.73~96.58㎡입니다. 피크원은 1층 33.76~63.84㎡, 2층 32.89~75.29㎡입니다. 층고는 1층 6.0m, 2층 5.0m로 계획되어 있습니다." },
  { q: "상가 분양가에 부가가치세가 포함되어 있나요?", a: "표에는 부가세 별도 금액과 부가세를 더한 합계를 함께 적었습니다. 부가세는 건축비의 10%이며 토지비에는 붙지 않습니다. 취득세와 등기비용은 두 금액 모두에 들어 있지 않습니다." },
  { q: "어떤 업종이 들어오는지 정해졌나요?", a: "업종(MD) 계획은 아직 확정되지 않았습니다. 계획이 확정되면 점포 면적이 바뀔 수 있으니 계약할 때 최종 설계도서와 계약서를 확인해 주세요." },
];

function Faq({ faq }: { faq: GuideFaq[] }) {
  return (
    <Block label="자주 묻는 질문" title="자주 묻는 질문">
      <div className="seo-guide__faq">
        {faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>
    </Block>
  );
}

export function OfficetelGuide() {
  return (
    <div className="product-guide">
      <Block label="오피스텔 타입별 분양가" title="타입별 분양가와 면적">
        <p className="product-guide__lead">청라 아크원 푸르지오 오피스텔은 987실이며 분양가는 7억 7,140만~14억 500만원입니다. 부가가치세가 포함된 금액이고 유상옵션, 취득세, 등기비용, 인지세는 별도입니다.</p>
        <Table columns={["타입", "공급금액", "전용면적", "호실 수", "위치", "계약면적"]} rows={OT_TYPES.map(([t, at, n, ex, ct, won]) => [t, won, ex, n, at, ct])} />
      </Block>
      <Block label="층별 공급금액" title="층별로 얼마나 다른가">
        <p className="product-guide__lead">같은 타입도 층이 올라가면 금액이 달라집니다. 대표 층 6곳만 뽑았으며 나머지 층은 위의 타입 안내에서 고를 수 있습니다.</p>
        <Table columns={["타입", "위치", "2층", "10층", "21층", "30층", "40층", "49층"]} rows={OT_FLOORS} />
      </Block>
      <Block label="납부 조건" title="계약금·중도금·잔금">
        <Table
          columns={["구분", "비율", "납부 시기(분양광고 기준)"]}
          rows={[
            ["계약금 1차", "1,000만원", "계약할 때"],
            ["계약금 2차", "5%에서 1차를 뺀 금액", "계약 후 30일 이내"],
            ["중도금 1~3회", "각 10%", "2027.07.15 · 2028.04.14 · 2029.01.15"],
            ["중도금 4~6회", "각 10%", "2029.09.14 · 2030.05.15 · 2030.12.16"],
            ["잔금", "35%", "입주지정일"],
          ]}
        />
        <p className="product-guide__note">중도금 납부일은 예정일이며 공정 확인에 따라 바뀔 수 있습니다. 중도금 대출은 무이자 조건 융자알선 예정이고 정부 정책과 금융권 사정에 따라 달라질 수 있습니다. 선착순 계약의 납부일은 계약서로 확인해 주세요.</p>
        <ul className="product-guide__links">
          <li><a href={`${QA_HOME}/officetel-payment`}>오피스텔 중도금 대출과 납부 순서 자세히 보기</a></li>
          <li><a href={`${QA_HOME}/officetel-resale`}>오피스텔 전매와 주택 수 자세히 보기</a></li>
          <li><Link to="/compare">아파트와 오피스텔 비교하기</Link></li>
        </ul>
      </Block>
      <Faq faq={OT_PAGE_FAQ} />
      <p className="product-guide__note">출처: 청라 아크원 푸르지오 오피스텔 분양광고(2026.11.20). 원문 대조일 2027.01.01. 분양광고와 계약서가 이 안내보다 우선합니다.</p>
    </div>
  );
}

const UNIT_COLS = ["호", "부가세 포함", "부가세 별도", "전용면적", "계약면적"];
const unitRows = (rows: string[][]) => rows.map(([no, ex, ct, net, total]) => [no, total, net, ex, ct]);

export function CommercialGuide() {
  return (
    <div className="product-guide">
      <Block label="상가 층별 분양가" title="층별 분양가와 점포 면적">
        <p className="product-guide__lead">청라 아크원 푸르지오 상업시설은 지상 1~2층 43개 점포입니다. 분양가는 부가가치세를 포함해 1층 3억 2,200만원부터, 2층 1억 200만원부터입니다.</p>
        <Table columns={["구분", "분양가(부가세 포함)", "점포 수", "전용면적"]} rows={CM_FLOORS.map(([f, n, ex, won]) => [f, won, n, ex])} />
      </Block>
      <Block label="점포별 분양가" title="점포별 분양가 표">
        <p className="product-guide__lead">가격표에 실린 금액입니다. 지금 분양받을 수 있는 점포는 모델하우스 방문 상담 때 안내합니다.</p>
        <details className="product-guide__fold">
          <summary>아크원 43개 점포 보기</summary>
          <Table columns={UNIT_COLS} rows={unitRows(CM_UNITS.M5)} />
        </details>
        <details className="product-guide__fold">
          <summary>피크원 53개 점포 보기</summary>
          <Table columns={UNIT_COLS} rows={unitRows(CM_UNITS.B1)} />
        </details>
      </Block>
      <Faq faq={CM_PAGE_FAQ} />
      <p className="product-guide__note">출처: 청라 피크원·아크원 푸르지오 근린생활시설 면적·가격표(2026.12.02). 원문 대조일 2027.01.01. 분양가와 조건은 사업주체 사정에 따라 바뀔 수 있으며 계약서와 최종 설계도서가 우선합니다.</p>
    </div>
  );
}
