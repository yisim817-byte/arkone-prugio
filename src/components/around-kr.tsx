/* ARK-1229 아크원푸르지오.site 전용 주변 안내(히어로 바로 아래). 사실·출처는 청라아크원푸르지오.site 입지 구간(2026-12-29)과 같은 근거. */
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";

const V = "/hero-kr";

const ITEMS = [
  { id: "starfield", name: "스타필드 청라", now: "공사 중 · 2028년 개장 예정" },
  { id: "dome", name: "돔구장", now: "공사 중 · 2만 1,000석 계획" },
  { id: "asan", name: "서울아산청라병원", now: "공사 중 · 2029년 준공 예정" },
  { id: "line7", name: "7호선 청라연장", now: "건설 중 · 개통시기 미정" },
  { id: "gtx", name: "GTX-D·E", now: "계획안 · 시기 미정", plan: true },
];

/** 사진을 먼저 보이고, 화면에 들어올 때만 영상을 받아 재생한다. */
function Film({ src, small, alt }: { src: string; small?: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!v || saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return v.pause();
      v.muted = true;
      if (!v.src) v.src = `${V}/${small && window.matchMedia("(max-width: 767px)").matches ? small : src}.mp4`;
      v.play().catch(() => { /* 자동재생이 막히면 사진이 남는다 */ });
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, [src, small]);
  return (
    <>
      <picture>
        {small && <source media="(max-width: 767px)" srcSet={`${V}/${small}.webp`} />}
        <img src={`${V}/${src}.webp`} alt={alt} width={1280} height={720} loading="lazy" decoding="async" />
      </picture>
      <video ref={ref} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} onPlaying={(e) => e.currentTarget.classList.add("is-on")} />
    </>
  );
}

function Item({ i, q, a, src, cap, children }: { i: number; q: string; a: ReactNode; src: string; cap: string; children: ReactNode }) {
  const it = ITEMS[i];
  return (
    <article id={`around-${it.id}`} className={`ak__i ak__i--${it.id}${it.plan ? " is-plan" : ""}`}>
      <figure>
        <div className="ak__m">{children}</div>
        <figcaption>{cap}</figcaption>
      </figure>
      <p className="ak__s"><b>{it.name}</b><span>{it.now}</span></p>
      <h3>{q}</h3>
      <p className="ak__a">{a}</p>
      <small>{src}</small>
    </article>
  );
}

export function AroundKr() {
  return (
    <section id="around" className="ak" aria-labelledby="ak-title">
      <div className="ak__w">
        <header className="ak__h">
          <div>
            <h2 id="ak-title">아크원 가까이,<br />무엇이 들어서나요?</h2>
            <p>실선은 짓고 있는 곳, 점선은 계획 단계입니다. <span>2026년 12월 29일</span>에 확인한 내용입니다.</p>
            <a className="ak__skip" href="#lv1-apt">분양가부터 보기</a>
          </div>
          <ul>
            {ITEMS.map((t) => (
              <li key={t.id} className={t.plan ? "is-plan" : undefined}>
                <a href={`#around-${t.id}`}><b>{t.name}</b><i aria-hidden="true" /><span>{t.now}</span></a>
              </li>
            ))}
          </ul>
        </header>

        <div className="ak__g">
          <Item i={0} q="스타필드 청라는 언제 문을 여나요?"
            a="2028년 개장 예정입니다. 인천광역시는 2027년 말 준공을 목표로 발표했고, 공정률은 62%로 보도됐습니다."
            src="인천광역시 보도자료 2026.01.13 · 공정률 이투데이 2026.12.22"
            cap="스타필드 청라 공사 현장 · 영상 드세담(D-SeDam) 2026.12.28 촬영">
            <Film src="star_dse" small="star_dse_m" alt="돔 지붕이 올라간 스타필드 청라 공사 현장을 상공에서 본 모습" />
          </Item>
          <Item i={1} q="청라 돔구장은 몇 석인가요?"
            a="2만 1,000석으로 계획된 멀티스타디움입니다. 스타필드 청라 안에 쇼핑시설과 함께 짓고 있습니다."
            src="인천광역시 보도자료 2026.01.13 · 2만 3,000석으로 전한 보도도 있습니다"
            cap="위에서 본 돔 지붕 · 영상 드세담(D-SeDam) 2026.12.28 촬영">
            <Film src="star_top" alt="하늘에서 내려다본 청라 돔구장의 팔각형 지붕" />
          </Item>
          <Item i={2} q="서울아산청라병원은 어디까지 왔나요?"
            a="2025년 12월 29일 착공했고 2029년 준공 예정입니다. 지하 2층~지상 19층, 약 800병상 규모입니다."
            src="인천광역시 보도자료 2025.12.30"
            cap="서울아산청라병원 조감도 · 실제와 다를 수 있습니다">
            <img src="/landing-v1/img/infra_asan.jpg" alt="서울아산청라병원 조감도" width={520} height={550} loading="lazy" decoding="async" />
          </Item>
          <Item i={3} q="단지 가까이에 7호선 역이 생기나요?"
            a="단지 남쪽에 국제업무단지역(예정)이 계획되어 있습니다. 석남역에서 청라국제도시역까지 잇는 노선으로, 건설 중이며 개통시기는 미정입니다."
            src="대도시권광역교통위원회 고시 제2022-01호 · 역 이름은 바뀔 수 있습니다"
            cap="5공구 본선터널 · 인천광역시 도시철도건설본부 2026.12 · 공공누리 제1유형">
            <img src={`${V}/l7_5.webp`} alt="7호선 청라연장선 5공구 본선터널 내부" width={1100} height={825} loading="lazy" decoding="async" />
          </Item>
          <Item i={4} q="GTX-D·E는 확정된 노선인가요?"
            a="아직 아닙니다. 제5차 국가철도망 구축계획(안)에 신규사업으로 담긴 단계이며, 정거장과 사업 시기는 정해지지 않았습니다."
            src="국토교통부 공청회 2026.12.4 · 노선과 시기는 바뀔 수 있습니다"
            cap="방향만 나타낸 개념도 · 정거장 미정">
            <svg viewBox="0 0 400 300" role="img" aria-label="인천공항 방면에서 청라 방면을 지나 두 갈래로 나뉘는 GTX-D·E 노선 구상 개념도">
              <g className="ak__gx"><path d="M-400 196H-10C60 196 90 160 160 150S270 214 410 220H800" /><path d="M-400 196H-10C60 196 90 160 160 150S270 78 410 66H800" /></g>
              <text x="24" y="232">인천공항 방면</text><text x="376" y="258" textAnchor="end">강남 · 삼성 방면</text><text x="376" y="42" textAnchor="end">연신내 · 덕소 방면</text>
              <text className="ak__k" x="300" y="176">D</text><text className="ak__k" x="282" y="82">E</text>
            </svg>
          </Item>
        </div>

        <footer className="ak__f">
          <p>예정 · 계획 사항은 관계기관 사정에 따라 변경 · 지연 · 취소될 수 있습니다. <Link to="/pages/location">입지안내 전체 보기</Link></p>
          <nav aria-label="다음 안내">
            <a href="#lv1-apt">분양가 보기</a>
            <Link to="/register">방문고객등록</Link>
            <Link to="/visit">방문예약</Link>
          </nav>
        </footer>
      </div>
    </section>
  );
}
