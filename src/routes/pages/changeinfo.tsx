import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { ZoomButton } from "@/components/notice";
import { canonicalLinks, faqJsonLd, isEnHost, tx } from "@/lib/seo-host";
import { META } from "@/lib/i18n/en";
import { GuideAnswer, GuideDetail, type GuideFaq } from "@/components/seo-guide";
import { SRC_APPLYHOME } from "@/lib/arkone-facts";
import { imgDims } from "@/components/img";

const FAQ_KO: GuideFaq[] = [
  { q: "바뀐 청약 일정은 무엇을 기준으로 하나요?", a: "청라 아크원 푸르지오 청약 일정은 2026.10.22에 게시된 입주자모집공고 기준입니다. 특별공급은 11.02이고 1순위는 11.03이며 2순위는 11.04입니다." },
  { q: "분양가 상한제 적용 단지인가요?", a: "청라 아크원 푸르지오 아파트는 분양가 상한제가 적용됩니다. 예상 가격이나 시세는 적지 않습니다." },
  { q: "당첨 후 계약일은 언제인가요?", a: "계약은 11.22부터 11.24까지입니다. 당첨자 발표는 11.10에 있었습니다. 결과는 청약홈에서 확인할 수 있습니다." },
  { q: "견본주택은 언제까지 운영하나요?", a: "견본주택은 별도 공지 시까지 운영합니다." },
  { q: "무순위 세대수나 경쟁률도 안내하나요?", a: "무순위 세대수와 경쟁률은 이 페이지에 없습니다. 입주자모집공고문과 청약홈에서 확인하세요." },
];

export const Route = createFileRoute("/pages/changeinfo")({
  component: ChangeInfoPage,
  head: () => ({
    meta: [
      { title: tx("청라 아크원 푸르지오 청약제도 변경사항 | 청약안내", META.changeinfo.title) },
      { name: "description", content: tx("청라 아크원 푸르지오 청약 전 확인할 청약제도 변경 내용. 공급 유형·자격·청약 일정은 2026.10.22(목) 게시된 입주자모집공고 기준입니다.", META.changeinfo.desc) },
    ],
    links: canonicalLinks("/pages/changeinfo"),
    scripts: isEnHost() ? [] : faqJsonLd(FAQ_KO, "/pages/changeinfo"),
  }),
});

function ChangeInfoPage() {
  const src = "/resources/img/sub/changeinfo-guide.v4.webp";
  return (
    <SiteShell path="/pages/changeinfo">
      <div className="page_content">
        <section className="page_container">
          <GuideAnswer title={tx("청라 아크원 푸르지오 청약 전 확인할 청약제도 변경 사항", META.changeinfo.h1)}>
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
            <p>{tx("청라 아크원 푸르지오에 적용되는 공급 유형·자격 요건·청약 일정은 2026.10.22(목) 게시된 입주자모집공고 기준으로 청약 일정·일반공급·특별공급 안내에 정리했습니다. 청라 아크원 푸르지오는 입주자모집공고 게시 2026.10.22(목) · 견본주택은 별도 공지 시까지 운영합니다. 세부 일정은 대표번호 1833-3872로 문의해 주세요.", "Supply type eligibility and the application schedule for Cheongna Ark-One Prugio follow the recruitment notice posted on 22 Oct 2026. The notice was posted on 22 Oct 2026 and the model house is open until further notice. Call 1833-3872 for details.")}</p>
          </GuideAnswer>
          <figure>
            <img src={src} alt="청라 아크원 푸르지오 신생아·신혼·생애최초 변경 전후를 적은 청약제도 안내문" {...imgDims(src)} data-dims="" />
          </figure>
          <ZoomButton href={src} />
          <GuideDetail
            links={[
              { to: "/pages/schedule", label: "분양 일정·청약 안내" },
              { to: "/pages/changeinfo", label: "변경된 청약제도" },
              { to: "/pages/docspecial", label: "특별공급 안내" },
              { to: "/pages/docnormal", label: "일반공급 안내" },
              { to: "/pages/overview", label: "분양 사업개요" },
            ].filter((l) => l.to !== "/pages/changeinfo")}
            sources={[{ ...SRC_APPLYHOME, date: isEnHost() ? SRC_APPLYHOME.date : "2026-10-29" }]}
            faq={isEnHost() ? undefined : FAQ_KO}
          />
        </section>
      </div>
    </SiteShell>
  );
}
