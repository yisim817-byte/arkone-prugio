/* ARK-1229 아크원푸르지오.site 전용 첫 화면. 켜는 주소는 src/lib/seo-host.ts isHeroKrHost.
   영상은 공식 홈페이지 hero_video.mp4 · hero_video_m_2.mp4(2026-10-02)를 같은 화면 그대로 용량만 줄인 것. */
import { Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { VISIT_RULE } from "@/lib/sales-state";

export const HERO_KR_CSS = "/hero-kr/hero-kr.css?v=20261229b";
const V = "/hero-kr";

const FACTS = [
  { k: "아파트", v: "868", u: "세대", s: "분양가상한제 적용" },
  { k: "오피스텔", v: "987", u: "실", s: "멀티 발코니" },
  { k: "상업시설", v: "43", u: "개", s: "아크원 점포" },
  { k: "입주예정", v: "2031.08", u: "", s: "청라국제업무단지 M5블록" },
];

export function HeroKr({ onVideo }: { onVideo: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);

  // 포스터(영상 첫 장면)를 먼저 그리고, 페이지를 다 읽은 뒤 화면 폭에 맞는 영상 하나만 받는다.
  useEffect(() => {
    const v = ref.current;
    const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!v || saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let io: IntersectionObserver | undefined;
    const start = () => {
      v.muted = true;
      v.src = window.matchMedia("(max-width: 1024px)").matches ? `${V}/hero_mo.mp4` : `${V}/hero_pc.mp4`;
      io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) v.play().catch(() => { /* 자동재생이 막히면 포스터가 남는다 */ });
        else v.pause();
      });
      io.observe(v);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      io?.disconnect();
    };
  }, []);

  return (
    <section id="hero" className="hk" aria-labelledby="hk-title">
      <div className="hk__stage">
        <div className="hk__media">
          <picture>
            <source media="(max-width: 1024px)" srcSet={`${V}/hero_mo.webp`} width={952} height={2256} />
            <img src={`${V}/hero_pc.webp`} width={1920} height={1152} fetchPriority="high" alt="구름 위로 솟은 청라 아크원 푸르지오 주거동과 해 뜨는 수평선을 그린 CG" />
          </picture>
          <video ref={ref} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} onPlaying={(e) => e.currentTarget.classList.add("is-on")} />
        </div>
        <span className="hk__mist" aria-hidden="true" />

        <div className="hk__copy">
          <div className="hk__say">
            <p>10년의 기다림, <b>청라의 새로운 주거 기준이 되다</b></p>
            <p>청라의 정점을 빛내는 <b>푸르지오의 완성</b></p>
          </div>
          <h1 id="hk-title" className="hk__title">
            <span className="hk__line"><span>CHEONG NA</span></span>{" "}
            <span className="hk__line"><span>ARK-ONE</span></span>{" "}
            <span className="hk__line"><span>PRUGIO</span></span>{" "}
            <span className="hk__ko">청라 아크원 푸르지오</span>
          </h1>
        </div>

        <div className="hk__act">
          <div>
            <p className="hk__now"><strong>아파트 · 오피스텔 · 상업시설 선착순 분양 중</strong><span>{VISIT_RULE}</span></p>
            <p className="hk__btns">
              <Link to="/visit" className="hk__btn hk__btn--fill">방문예약</Link>
              <Link to="/register" className="hk__btn">관심고객등록</Link>
            </p>
          </div>
          <button type="button" className="hk__film" onClick={onVideo}>
            <span className="hk__ring">
              <img src="/official/badge/hero_circle_text.v100.svg" width={140} height={140} alt="" />
              <i aria-hidden="true" />
            </span>
            <span>청라 아크원 홍보영상</span>
          </button>
        </div>

        <dl className="hk__facts">
          {FACTS.map((f) => (
            <div key={f.k}>
              <dt>{f.k}</dt>
              <dd><b>{f.v}</b>{f.u}<small>{f.s}</small></dd>
            </div>
          ))}
        </dl>
        <small className="hk__cg">※ CG 영상으로 실제와 다를 수 있습니다.</small>
      </div>
      <div className="hk__desc">
        <p>청라 아크원 푸르지오는 인천 청라국제업무단지 M5블록에 아파트 868세대, 오피스텔 987실과 상업시설을 공급하는 푸르지오 단지입니다.</p>
      </div>
    </section>
  );
}
