import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { ZoomButton } from "@/components/notice";
import { canonicalLinks, faqJsonLd, isEnHost, tx } from "@/lib/seo-host";
import { META } from "@/lib/i18n/en";
import { GuideAnswer, GuideDetail, type GuideFaq } from "@/components/seo-guide";
import { SRC_APPLYHOME } from "@/lib/arkone-facts";
import { imgDims } from "@/components/img";
import { NoticeSpecial } from "@/components/notice-sections";

const FAQ_KO: GuideFaq[] = [
  { q: "특별공급 접수는 언제인가요?", a: "청라 아크원 푸르지오 특별공급 접수는 11.02(월)입니다. 물량과 자격은 2026.10.22에 게시된 입주자모집공고가 기준입니다." },
  { q: "특별공급에도 분양가 상한제가 적용되나요?", a: "이 아파트는 분양가 상한제 적용 단지입니다. 유형별 자격과 배정은 입주자모집공고 23면부터 36면에서 확인합니다." },
  { q: "공급금액은 공고 어디에서 보나요?", a: "아파트 공급금액표는 입주자모집공고문 6면부터 20면에 있습니다. 이 페이지에 없는 호실 금액은 그 표에서 확인합니다." },
  { q: "특별공급 당첨 뒤 계약은 언제인가요?", a: "당첨자 계약은 11.22(일)부터 11.24(화)까지입니다. 일정이 바뀌면 입주자모집공고문이 우선합니다." },
  { q: "특별공급 경쟁률은 이 페이지에 있나요?", a: "경쟁률은 적지 않습니다. 입주자모집공고문과 청약홈에서 확인하세요." },
];

export const Route = createFileRoute("/pages/docspecial")({
  component: DocSpecialPage,
  head: () => ({
    meta: [
      { title: tx("청라 아크원 푸르지오 특별공급 안내 | 청약 자격", META.docspecial.title) },
      { name: "description", content: tx("청라 아크원 푸르지오 특별공급 안내. 11.02(월) 접수. 자격·물량은 2026.10.22 게시 입주자모집공고와 청약홈에서 확인하세요.", META.docspecial.desc) },
    ],
    links: canonicalLinks("/pages/docspecial"),
    scripts: isEnHost() ? [] : faqJsonLd(FAQ_KO, "/pages/docspecial"),
  }),
});

function DocSpecialPage() {
  const src = "/resources/img/sub/docspecial-guide.v4.webp";
  return (
    <SiteShell path="/pages/docspecial">
      <div className="page_content">
        <section className="page_container">
          <GuideAnswer title={tx("청라 아크원 푸르지오 특별공급 안내 요약", META.docspecial.h1)}>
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
            <p>{tx("청라 아크원 푸르지오 특별공급은 11.02(월) 접수입니다. 유형별 공급 물량과 자격은 2026.10.22(목) 게시된 입주자모집공고 기준이며, 신청 전 청약홈 공고문을 확인하시기 바랍니다.", "Special supply for Cheongna Ark-One Prugio is accepted on 2 Nov. Volumes and eligibility follow the notice posted on 22 Oct 2026. Read the Applyhome notice before you apply.")}</p>
          </GuideAnswer>
{isEnHost() ? <NoticeSpecial /> : (
          <section className="seo-guide seo-guide-detail" aria-label="특별공급 진행 단계">
            <h2 className="seo-guide__subtitle">특별공급 진행 단계 (모두 진행됨)</h2>
            <ol>
              <li>입주자모집공고 게시 2026.10.22(목)</li>
              <li>특별공급 접수 11.02(월)</li>
              <li>당첨자 발표 11.10(화)</li>
              <li>당첨자 서류접수 11.12(목)~11.16(월)</li>
              <li>정당계약 11.22(일)~11.24(화)</li>
            </ol>
            <p>유형별 공급 물량과 자격은 입주자모집공고문(청약홈)에서 확인할 수 있습니다. 특별공급은 1세대당 평생 1회로 제한됩니다.</p>
          </section>
          )}
          <figure>
            <img src={src} alt="청라 아크원 푸르지오 기관추천·다자녀·신혼·생애최초 자격표가 있는 특별공급 안내문" {...imgDims(src)} data-dims="" />
          </figure>
          <ZoomButton href={src} />
          <GuideDetail
            links={[
              { to: "/pages/schedule", label: "분양 일정·청약 안내" },
              { to: "/pages/changeinfo", label: "변경된 청약제도" },
              { to: "/pages/docspecial", label: "특별공급 안내" },
              { to: "/pages/docnormal", label: "일반공급 안내" },
              { to: "/pages/overview", label: "분양 사업개요" },
            ].filter((l) => l.to !== "/pages/docspecial")}
            sources={[{ ...SRC_APPLYHOME, date: isEnHost() ? SRC_APPLYHOME.date : "2026-10-29" }]}
            faq={isEnHost() ? undefined : FAQ_KO}
          />
        </section>
      </div>
    </SiteShell>
  );
}
