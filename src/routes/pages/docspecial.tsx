import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { ZoomButton } from "@/components/notice";
import { canonicalLinks, faqJsonLd, isEnHost, tx } from "@/lib/seo-host";
import { META } from "@/lib/i18n/en";
import { GuideAnswer, GuideDetail, type GuideFaq } from "@/components/seo-guide";
import { SRC_APPLYHOME } from "@/lib/arkone-facts";
import { imgDims } from "@/components/img";
import { NOW_SENTENCE } from "@/lib/sales-state";
import { NoticeSpecial } from "@/components/notice-sections";

const FAQ_KO: GuideFaq[] = [
  { q: "특별공급에도 분양가 상한제가 적용되나요?", a: "이 아파트는 분양가 상한제 적용 단지입니다. 유형별 자격과 배정은 입주자모집공고 23면부터 36면에서 확인합니다." },
  { q: "공급금액은 공고 어디에서 보나요?", a: "아파트 공급금액표는 입주자모집공고문 6면부터 20면에 있습니다. 이 페이지에 없는 호실 금액은 그 표에서 확인합니다." },
  { q: "청라 아크원 푸르지오 103㎡B는 지금 분양받을 수 있나요?", a: "아파트 잔여 세대 전 타입, 오피스텔, 상업시설을 선착순으로 분양하고 있습니다. 분양받을 수 있는 동 · 호 · 점포는 모델하우스 방문 상담 때 안내합니다." },
  { q: "특별공급 경쟁률은 이 페이지에 있나요?", a: "경쟁률은 적지 않습니다. 입주자모집공고문과 청약홈에서 확인하세요." },
];

export const Route = createFileRoute("/pages/docspecial")({
  component: DocSpecialPage,
  head: () => ({
    meta: [
      { title: tx("청라 아크원 푸르지오 특별공급 안내 | 청약 자격", META.docspecial.title) },
      { name: "description", content: tx("청라 아크원 푸르지오 특별공급 안내. 아파트 잔여 세대 전 타입, 오피스텔, 상업시설을 선착순으로 분양하고 있습니다. 분양받을 수 있는 동 · 호 · 점포는 모델하우스 방문 상담 때 안내합니다. 자격·물량은 2026.10.22 게시 입주자모집공고와 청약홈에서 확인하세요.", META.docspecial.desc) },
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
                <p>{NOW_SENTENCE}</p>
                <p>
                  <Link to="/103b">103㎡B</Link>
                  {" · "}
                  <Link to="/pages/officetel">오피스텔 안내</Link>
                  {" · "}
                  <Link to="/pages/schedule">날짜별 일정</Link>
                </p>
              </section>
            )}
            <p>{tx("청라 아크원 푸르지오 특별공급의 유형별 공급 물량과 자격은 2026.10.22(목) 게시된 입주자모집공고 기준이며, 신청 전 청약홈 공고문을 확인하시기 바랍니다.", "Special supply for Cheongna Ark-One Prugio is accepted on 2 Nov. Volumes and eligibility follow the notice posted on 22 Oct 2026. Read the Applyhome notice before you apply.")}</p>
          </GuideAnswer>
{isEnHost() ? <NoticeSpecial /> : (
          <section className="seo-guide seo-guide-detail" aria-label="특별공급 안내">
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
