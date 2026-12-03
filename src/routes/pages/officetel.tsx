import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { canonicalLinks, faqJsonLd } from "@/lib/seo-host";
import { GuideAnswer, GuideDetail, type GuideFaq } from "@/components/seo-guide";
import { SITE_PHONE, SITE_TEL_HREF } from "@/lib/site-data";
import { OTD_CSS, OtDetail } from "@/components/ot-detail";

const TITLE = "청라 아크원 푸르지오 오피스텔 청약 | 12.7 일정·자격·공급금액";
const DESC =
  "청라 아크원 푸르지오 오피스텔 청약 12.7(월) 09:00~17:30. 청약통장 없이 만 19세 이상 신청, 105·121·136㎡ 공급금액과 발표·계약일 정리.";

const FAQ: GuideFaq[] = [
  {
    q: "오피스텔 청약 일정은 어떻게 되나요?",
    a: "견본주택은 12.4(금) 오픈입니다. 청약 접수는 12.7(월) 09:00~17:30이고, 당첨자 발표는 12.11(금), 정당계약은 12.12(토)~13(일)입니다. 분양광고 2026.11.20 기준입니다.",
  },
  {
    q: "오피스텔 청약에 청약통장이 필요한가요?",
    a: "필요하지 않습니다. 만 19세 이상이면 거주지역과 관계없이 청약통장 없이 신청할 수 있습니다.",
  },
  {
    q: "오피스텔 견본주택은 언제 열고, 방문 예약은 어디서 하나요?",
    a: "오피스텔 견본주택은 12.4(금) 오픈입니다(분양광고 2026.11.20). 방문 예약은 이 사이트 방문예약에서 하거나 1833-3872로 문의하면 됩니다.",
  },
  {
    q: "오피스텔 공급금액은 얼마인가요?",
    a: "부가세가 포함되고 옵션은 별도입니다. 105㎡ 7억 7,140만~10억 4,350만, 121㎡ 9억 2,280만~12억 3,690만, 136㎡ 10억 8,600만~14억 500만이며, 전체를 합치면 7억 7,140만~14억 500만입니다.",
  },
  {
    q: "오피스텔 당첨자는 어떤 방식으로 선정되나요?",
    a: "한국부동산원 무작위 전산추첨으로 당첨자를 정합니다.",
  },
  {
    q: "오피스텔 전매는 제한되나요?",
    a: "분양광고 기준 전매제한 기간은 없습니다. 전매는 권리의무승계 방식이며, 관련 법령이 바뀌면 달라질 수 있습니다.",
  },
];

export const Route = createFileRoute("/pages/officetel")({
  component: OfficetelPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
    ],
    links: [...canonicalLinks("/pages/officetel"), { rel: "stylesheet", href: OTD_CSS }],
    scripts: faqJsonLd(FAQ, "/pages/officetel"),
  }),
});

function OfficetelPage() {
  return (
    <SiteShell path="/pages/officetel">
      <div className="page_content">
        <section className="page_container">
          <GuideAnswer title="청라 아크원 푸르지오 오피스텔 청약 안내">
            <p>청약 접수는 12.7(월) 09:00~17:30에 청약Home에서 받습니다.</p>
            <p>
              만 19세 이상이면 거주지역과 관계없이 청약통장 없이 신청할 수 있고, 공급금액은 부가세 포함·옵션 별도로 7억
              7,140만~14억 500만입니다.
            </p>
          </GuideAnswer>

          <section className="seo-guide" aria-label="오피스텔 일정">
            <h2 className="seo-guide__subtitle">일정</h2>
            <div className="seo-guide__table_wrap">
              <table className="seo-guide__table">
                <thead>
                  <tr>
                    <th scope="col">구분</th>
                    <th scope="col">일시</th>
                    <th scope="col">출처</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">견본주택 오픈</th>
                    <td>12.4(금)</td>
                    <td>분양광고 2026.11.20</td>
                  </tr>
                  <tr>
                    <th scope="row">청약</th>
                    <td>12.7(월) 09:00~17:30 · 청약Home</td>
                    <td>분양광고 2026.11.20</td>
                  </tr>
                  <tr>
                    <th scope="row">당첨자 발표</th>
                    <td>12.11(금)</td>
                    <td>분양광고 2026.11.20</td>
                  </tr>
                  <tr>
                    <th scope="row">정당계약</th>
                    <td>12.12(토)~13(일)</td>
                    <td>분양광고 2026.11.20</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="seo-guide" aria-label="청약 자격">
            <h2 className="seo-guide__subtitle">청약 자격</h2>
            <div className="seo-guide__table_wrap">
              <table className="seo-guide__table">
                <thead>
                  <tr>
                    <th scope="col">항목</th>
                    <th scope="col">내용</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">나이</th>
                    <td>만 19세 이상</td>
                  </tr>
                  <tr>
                    <th scope="row">거주지역</th>
                    <td>무관</td>
                  </tr>
                  <tr>
                    <th scope="row">청약통장</th>
                    <td>불필요</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="seo-guide" aria-label="타입별 공급금액">
            <h2 className="seo-guide__subtitle">타입·공급금액</h2>
            <p>가장 작은 전용면적은 105.85㎡(105OA)입니다. 금액은 부가세 포함, 옵션 별도입니다.</p>
            <div className="seo-guide__table_wrap">
              <table className="seo-guide__table">
                <thead>
                  <tr>
                    <th scope="col">타입</th>
                    <th scope="col">공급금액</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">105㎡</th>
                    <td>7억 7,140만~10억 4,350만</td>
                  </tr>
                  <tr>
                    <th scope="row">121㎡</th>
                    <td>9억 2,280만~12억 3,690만</td>
                  </tr>
                  <tr>
                    <th scope="row">136㎡</th>
                    <td>10억 8,600만~14억 500만</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>전용률은 47.7~48.4%이고, 주차는 실당 약 1.72대입니다. 둘 다 공고 면적표·주차 대수로 계산한 값입니다.</p>
          </section>

          <section className="seo-guide" aria-label="청약 방법과 당첨">
            <h2 className="seo-guide__subtitle">청약 방법·당첨자 선정</h2>
            <p>신청 창구는 청약Home입니다. 당첨자는 한국부동산원 무작위 전산추첨으로 가립니다.</p>
          </section>

          <section className="seo-guide" aria-label="전매와 중도금">
            <h2 className="seo-guide__subtitle">전매·중도금</h2>
            <p>분양광고 기준 전매제한 기간은 없고, 권리의무승계 방식입니다. 관련 법령이 바뀌면 달라질 수 있습니다.</p>
            <p>
              중도금은 무이자 조건 융자알선 예정입니다. 정부 정책·금융권 사정에 따라 변경될 수 있고, 대출 가능 여부는
              금융기관 심사로 결정됩니다.
            </p>
          </section>

          <p>
            아파트와 다른 점은 자격·전매·중도금 조건을 한 표로 모아 둔{" "}
            <Link to="/compare">아파트와 오피스텔 비교</Link>에서 보면 됩니다.
          </p>

          {/* 오피스텔 상세 위젯: 8타입 평면·면적·층별 공급금액·납부일정·유상옵션(일정 요약은 위 표와 겹쳐 숨김) */}
          <section className="seo-guide" aria-label="타입별 평면·공급금액·옵션">
            <h2 className="seo-guide__subtitle">타입별 평면·층별 공급금액·유상옵션</h2>
            <p>8개 타입의 면적·평면과 동·층별 공급금액, 선택한 층의 납부일정, 유상옵션 금액을 확인할 수 있습니다.</p>
          </section>
          <OtDetail headerSelector=".header" hero={false} />

          <GuideDetail
            faq={FAQ}
            sources={[
              {
                label: "청약홈 공고 2026950089 · 분양광고 2026.11.20",
                href: "https://www.applyhome.co.kr/ai/aia/selectPRMOLttotPblancDetailView.do?houseManageNo=2026950089&pblancNo=2026950089&houseSecd=02",
                date: "2026-11-30",
              },
            ]}
          />

          <p className="plans-link">
            <Link to="/visit">방문 예약</Link>
            {" · "}
            <a href="/register?product=officetel">오피스텔 상담 등록</a>
            {" · "}
            <a href={SITE_TEL_HREF}>전화 {SITE_PHONE}</a>
          </p>
        </section>
      </div>
    </SiteShell>
  );
}
