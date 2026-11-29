import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { SubNotice } from "@/components/notice";
import { canonicalLinks, faqJsonLd, isEnHost, tx } from "@/lib/seo-host";
import { GuideDetail, type GuideFaq } from "@/components/seo-guide";
import { META } from "@/lib/i18n/en";
import { imgDims } from "@/components/img";

/* V112 Q9 (그록봇): FAQ 0 페이지 보강. 답은 §2·이 페이지 기존 문장만. 화면 = JSON-LD. */
const V112_FAQ: GuideFaq[] = [
  {
    "q": "청라 아크원 푸르지오는 분양가 상한제 적용 아파트인가요?",
    "a": "네. 청라 아크원 푸르지오 아파트는 분양가 상한제가 적용되는 단지입니다(입주자모집공고 2026.10.22 기준)."
  },
  {
    "q": "청라 아크원 푸르지오 아파트 조망은 어떤 구조인가요?",
    "a": "일부 세대는 2면 또는 3면 개방 구조로 오션·시티뷰를 누릴 수 있게 설계되었습니다. 조망은 동·층·호별로 다릅니다."
  },
  {
    "q": "수납 공간은 어떻게 구성되나요?",
    "a": "팬트리 2개소 이상을 제공합니다. 이미지는 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있습니다."
  }
];

export const Route = createFileRoute("/pages/premium")({
  component: PremiumPage,
  head: () => ({
    meta: [
      { title: tx("청라 아크원 푸르지오 프리미엄 | 상품 특징 안내", META.premium.title) },
      { name: "description", content: tx("청라 아크원 푸르지오 프리미엄. 오션·시티뷰(일부 세대), 분양가 상한제 적용, 팬트리 2개소 이상 등 상품 특징을 정리했습니다.", META.premium.desc) },
    ],
    links: canonicalLinks("/pages/premium"),
    scripts: isEnHost() ? [] : faqJsonLd(V112_FAQ, "/pages/premium"),
  }),
});

function Pic({
  src,
  m,
  alt,
}: {
  src: string;
  m: string;
  alt: string;
}) {
  return (
    <figure className="premium_image">
      <picture>
        <source media="(max-width: 1024px)" srcSet={m} />
        <img src={src} alt={alt} {...imgDims(src)} data-dims="" />
      </picture>
      <figcaption>이미지컷</figcaption>
    </figure>
  );
}

function PremiumPage() {
  return (
    <SiteShell path="/pages/premium">
      <div className="page_content">
        <section className="page_container">
          {/* SEO_PUSH 2026-10-06 P1-1: 페이지 고유 H1 (title 앞부분) */}
          <h1 className="page-h1">{tx("청라 아크원 푸르지오 프리미엄", META.premium.h1)}</h1>
          <header className="premium_intro">
            <p>{tx("청라 아크원 푸르지오 상품 안내", "Cheongna Ark-One Prugio product guide")}</p>
            <h2>{tx("주요 상품 특징", "Main product features")}</h2>
            <strong>{tx("청라 아크원 푸르지오", "Cheongna Ark-One Prugio")}</strong>
          </header>
          <div className="premium_features">
            <article className="premium_feature premium_feature-01">
              <div className="premium_feature__content">
                <span className="premium_feature__number">PREMIUM 01</span>
                <h2>
                  {tx("총 2,911세대·실", "2911 units and rooms")} <br className="m-only" /> {tx("푸르지오 브랜드타운", "Prugio brand town")}
                </h2>
                <p>
                  {tx("최고 49층 총 2,911세대·실", "Up to 49 floors and 2911 units and rooms")}<small>{tx("(청라 피크원 푸르지오 포함)", "(including Cheongna Peakone Prugio)")}</small>{tx("로", "")} <br /> {tx("청라국제업무단지 푸르지오 대규모 브랜드타운", "a large Prugio brand town in the Cheongna International Business District")}
                </p>
              </div>
              <div className="premium_feature__images premium_feature__images-pair">
                <Pic src="/resources/img/sub/premium_01_img_1.v4.jpg" m="/resources/img/sub/premium_01_img_1_m.v4.jpg" alt="청라 아크원 푸르지오 저녁 도시 전경" />
                <Pic src="/resources/img/sub/premium_01_img_2.v4.jpg" m="/resources/img/sub/premium_01_img_2_m.v4.jpg" alt="청라 아크원 푸르지오 고층 세대에서 바깥을 바라보는 모습" />
              </div>
            </article>

            <article className="premium_feature premium_feature-02 premium_feature-reverse">
              <div className="premium_feature__content">
                <span className="premium_feature__number">PREMIUM 02</span>
                <h2>
                  국제업무단지의 <br className="m-only" /> 센트럴 라이프
                </h2>
                <p>
                  청라의 중심으로 완성되는
                  <br />
                  국제업무단지의 특별한 주거 가치
                </p>
              </div>
              <div className="premium_feature__images">
                <Pic src="/resources/img/sub/premium_02_img_1.v4.jpg" m="/resources/img/sub/premium_02_img_1_m.v4.jpg" alt="청라 아크원 푸르지오 도심을 오가는 사람들의 모습" />
              </div>
            </article>

            <article className="premium_feature premium_feature-03">
              <div className="premium_feature__content">
                <span className="premium_feature__number">PREMIUM 03</span>
                <h2>오션 ∙ 시티뷰 조망 특화</h2>
                <p>
                  오션 ∙ 시티뷰를 동시에 누리는 <br /> 2면 or 3면 개방구조<small>(일부세대)</small>
                </p>
              </div>
              <div className="premium_feature__images premium_feature__images-stack">
                <Pic src="/resources/img/sub/premium_03_img_1.v4.jpg" m="/resources/img/sub/premium_03_img_1_m.v4.jpg" alt="청라 아크원 푸르지오 바다 풍경이 보이는 모습" />
                <Pic src="/resources/img/sub/premium_03_img_2.v4.jpg" m="/resources/img/sub/premium_03_img_2_m.v4.jpg" alt="청라 아크원 푸르지오 노을지는 바다 풍경이 보이는 모습" />
              </div>
            </article>

            <article className="premium_feature premium_feature-04 premium_feature-reverse">
              <div className="premium_feature__content">
                <span className="premium_feature__number">PREMIUM 04</span>
                <h2>
                  분양가 상한제 <br className="m-only" /> 적용 아파트
                </h2>
                <p>
                  청라가 기다려온 신규공급 <br /> 2017년 이후 10년만의 분양가 상한제 공급 아파트 <br />{" "}
                  <small>※ 500세대 이상 대단지 기준</small>
                </p>
              </div>
              <div className="premium_feature__images premium_feature__images-pair">
                <Pic src="/resources/img/sub/premium_04_img_1.v4.jpg" m="/resources/img/sub/premium_04_img_1_m.v4.jpg" alt="청라 아크원 푸르지오 고급스러운 실내 이미지" />
                <Pic src="/resources/img/sub/premium_04_img_2.v4.jpg" m="/resources/img/sub/premium_04_img_2_m.v4.jpg" alt="청라 아크원 푸르지오 프리미엄 실내 인테리어" />
              </div>
            </article>

            <article className="premium_feature premium_feature-05">
              <div className="premium_feature__content">
                <span className="premium_feature__number">PREMIUM 05</span>
                <h2>멀티 라이프 플랫폼</h2>
                <p>
                  팬트리 2개소 이상 제공
                  <br />
                  다양한 공간 활용의 멀티 발코니<small>(OT)</small>
                </p>
              </div>
              <div className="premium_feature__images premium_feature__images-pair">
                <Pic src="/resources/img/sub/premium_05_img_1.v4.jpg" m="/resources/img/sub/premium_05_img_1_m.v4.jpg" alt="청라 아크원 푸르지오 멀티 발코니 공간 활용 이미지컷(CG)" />
                <Pic src="/resources/img/sub/premium_05_img_2.v4.jpg" m="/resources/img/sub/premium_05_img_2_m.v4.jpg" alt="청라 아크원 푸르지오 팬트리 수납 공간 이미지컷(CG)" />
              </div>
            </article>
          </div>
          <SubNotice items={["상기 이미지는 소비자의 이해를 돕기 위한 것으로 실제와 차이가 있을 수 있습니다."]} />
          {isEnHost() ? null : <GuideDetail faq={V112_FAQ} />}
{isEnHost() ? null : (
          <p className="v112-src" style={{ maxWidth: 1080, margin: "24px auto", padding: "0 20px", fontSize: 13, color: "#666" }}>출처: 청약홈 입주자모집공고(2026.10.22 게시) · 확인 기준일 2026-11-29</p>
          )}
        </section>
      </div>
    </SiteShell>
  );
}
