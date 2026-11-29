import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { ZoomButton } from "@/components/notice";
import { canonicalLinks, faqJsonLd, isEnHost, tx } from "@/lib/seo-host";
import { META } from "@/lib/i18n/en";
import { GuideAnswer, GuideDetail, type GuideFaq } from "@/components/seo-guide";
import { SRC_APPLYHOME } from "@/lib/arkone-facts";
import { imgDims } from "@/components/img";
import { NoticeEligibility } from "@/components/notice-sections";

const FAQ_KO: GuideFaq[] = [
  { q: "일반공급 1순위와 2순위는 언제 받나요?", a: "1순위 접수는 11.03(화)이고 2순위 접수는 11.04(수)입니다. 당첨자 발표는 11.10(화)에 있었습니다. 결과는 청약홈에서 확인할 수 있습니다." },
  { q: "일반공급 계약은 언제 진행되었나요?", a: "계약은 11.22(일)부터 11.24(화)까지 진행되었습니다. 서류 접수는 11.12(목)부터 11.16(월)까지 진행되었습니다." },
  { q: "입주 예정 시기는 언제인가요?", a: "입주 예정은 2031년 08월입니다. 공정에 따라 바뀔 수 있습니다." },
  { q: "전매제한과 거주의무는 어떻게 되나요?", a: "전매제한은 3년이고 재당첨 제한은 10년입니다. 거주의무는 없습니다." },
  { q: "청약통장 예치금 액수는 어디에 있나요?", a: "예치 기준액은 입주자모집공고에 있습니다. 이 안내에서 빠지거나 다른 숫자는 공고문과 청약홈에서 확인합니다." },
];

export const Route = createFileRoute("/pages/docnormal")({
  component: DocNormalPage,
  head: () => ({
    meta: [
      { title: tx("청라 아크원 푸르지오 일반공급 안내 | 순위·접수", META.docnormal.title) },
      { name: "description", content: tx("청라 아크원 푸르지오 일반공급 안내. 1순위 11.03(화) · 2순위 11.04(수) · 당첨자 발표 11.10(화). 2026.10.22 공고 기준.", META.docnormal.desc) },
    ],
    links: canonicalLinks("/pages/docnormal"),
    scripts: isEnHost() ? [] : faqJsonLd(FAQ_KO, "/pages/docnormal"),
  }),
});

function DocNormalPage() {
  const src = "/resources/img/sub/02_일반공급.v4.webp";
  return (
    <SiteShell path="/pages/docnormal">
      <div className="page_content">
        <section className="page_container">
          <GuideAnswer title={tx("청라 아크원 푸르지오 일반공급 안내 요약", META.docnormal.h1)}>
            {isEnHost() ? null : (
              <section className="seo-guide" aria-label="현재 청약 상태">
                <p>아파트 청약 접수·발표(11.02~11.10)는 지난 일정입니다.</p>
                <p>지금은 103㎡B 계약이 진행 중이고(2026.11.29 기준) 84㎡·103㎡A는 12.26(토) 선착순 계약 예정이며(무순위 결과에 따름), 오피스텔 청약은 12.7(월)입니다.</p>
                <p>
                  <Link to="/103b">103㎡B</Link>
                  {" · "}
                  <Link to="/pages/officetel">오피스텔 청약</Link>
                  {" · "}
                  <Link to="/pages/schedule">날짜별 일정</Link>
                </p>
              </section>
            )}
            <p>{tx("청라 아크원 푸르지오 일반공급은 1순위 11.03(화), 2순위 11.04(수) 접수이며 당첨자 발표는 11.10(화)에 있었습니다. 결과는 청약홈에서 확인할 수 있습니다. 2026.10.22(목) 게시된 입주자모집공고 기준이며, 신청 전 청약홈 공고문을 확인하시기 바랍니다.", "General supply for Cheongna Ark-One Prugio is first rank on 3 Nov and second rank on 4 Nov. Winners were announced on 10 Nov. Results can be checked on Applyhome. This follows the notice posted on 22 Oct 2026. Read the Applyhome notice before you apply.")}</p>
          </GuideAnswer>
{isEnHost() ? <NoticeEligibility /> : (
          <section className="seo-guide seo-guide-detail" aria-label="일반공급 진행 단계">
            <h2 className="seo-guide__subtitle">일반공급 진행 단계 (모두 진행됨)</h2>
            <ol>
              <li>입주자모집공고 게시 2026.10.22(목)</li>
              <li>1순위 접수 11.03(화) → 2순위 접수 11.04(수)</li>
              <li>당첨자 발표 11.10(화)</li>
              <li>당첨자 서류접수 11.12(목)~11.16(월)</li>
              <li>정당계약 11.22(일)~11.24(화)</li>
            </ol>
            <p>2026.11.29 기준 103㎡B 계약이 진행 중이며, 84㎡·103㎡A는 12.26(토) 선착순 계약이 예정되어 있습니다(무순위 결과에 따름). 청약 자격의 세부 기준은 입주자모집공고문(청약홈)에서 확인할 수 있습니다.</p>
          </section>
          )}
          <figure>
            <img src={src} alt="청라 아크원 푸르지오 청약 전 확인사항과 예치금액 표를 담은 일반공급 안내문" {...imgDims(src)} data-dims="" />
          </figure>
          <ZoomButton href={src} />
          <GuideDetail
            links={[
              { to: "/pages/schedule", label: "분양 일정·청약 안내" },
              { to: "/pages/changeinfo", label: "변경된 청약제도" },
              { to: "/pages/docspecial", label: "특별공급 안내" },
              { to: "/pages/docnormal", label: "일반공급 안내" },
              { to: "/pages/overview", label: "분양 사업개요" },
            ].filter((l) => l.to !== "/pages/docnormal")}
            sources={[{ ...SRC_APPLYHOME, date: isEnHost() ? SRC_APPLYHOME.date : "2026-10-29" }]}
            faq={isEnHost() ? undefined : FAQ_KO}
          />
        </section>
      </div>
    </SiteShell>
  );
}
