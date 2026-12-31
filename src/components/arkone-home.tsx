/* ARK-1231 www.arkone-prugio.site 전용 첫 화면. 켜는 주소는 src/lib/seo-host.ts isArkoneHost.
   숏폼 · 롱폼을 보고 온 고객이 상품을 고르고, 가격 · 평면을 보고, 등록까지 한 화면에서 끝내는 순서로 짰다. */
import { useCallback, useEffect, useRef, useState } from "react";
import { ArkoneSheet, loadSaved, saveReceipt, type Saved } from "@/components/arkone-sheet";
import { PrivacyModal } from "@/components/privacy-modal";
import { YoutubeModal } from "@/components/youtube-modal";
import { PRODUCTS, productOf, type Kind, type ProductId } from "@/lib/arkone-data";
import { AS_OF } from "@/lib/sales-state";
import { SITE_PHONE, SITE_TEL_HREF, YOUTUBE_ID } from "@/lib/site-data";

export const ARKONE_HOME_CSS = "/arkone-home/arkone-home.css?v=20261231";
export const ARKONE_TITLE = "청라 아크원 푸르지오 | 분양가 · 평면 · 방문고객등록";
export const ARKONE_DESC = "아파트 84 · 103㎡, 오피스텔 105 · 121 · 136㎡, 상업시설 선착순 분양 중. 분양가와 평면을 상품별로 확인하고 방문예약까지 이어집니다.";

const P = "/arkone-home";
const MOBILE = "(max-width: 767px)";

/** 사진을 먼저 보이고, 화면에 들어왔을 때만 영상을 받아 재생한다. */
function Film({ poster, posterMo, src, srcMo, alt, w, h, eager, play = true }: {
  poster: string; posterMo?: string; src: string; srcMo?: string; alt: string; w: number; h: number; eager?: boolean; play?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!v || saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!play) return v.pause();
    let io: IntersectionObserver | undefined;
    const start = () => {
      io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return v.pause();
        v.muted = true;
        if (!v.src) v.src = srcMo && window.matchMedia(MOBILE).matches ? srcMo : src;
        v.play().catch(() => { /* 자동재생이 막히면 사진이 남는다 */ });
      }, { threshold: 0.2 });
      io.observe(v);
    };
    if (!eager || document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => { io?.disconnect(); window.removeEventListener("load", start); };
  }, [src, srcMo, eager, play]);
  return (
    <>
      <picture>
        {posterMo ? <source media={MOBILE} srcSet={posterMo} /> : null}
        <img src={poster} alt={alt} width={w} height={h} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} />
      </picture>
      <video ref={ref} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} onPlaying={(e) => e.currentTarget.classList.add("is-on")} />
    </>
  );
}

const Badge = ({ src, label }: { src: string; label: string }) => (
  <span className="ah-badge" role="img" aria-label={label}>
    <img src="/official/badge/hero_circle_text.v100.svg" alt="" width={88} height={88} />
    <img src={src} alt="" width={88} height={88} />
  </span>
);

const STATIONS: [string, string, string?][] = [
  ["석남역", "운행 중", "on"], ["독골사거리역", "예정"], ["가현역", "예정"], ["커낼웨이역", "예정"], ["시티타워역", "예정"],
  ["국제업무단지역", "예정 · 아크원 인접", "me"], ["스타필드역", "예정"], ["청라국제도시역", "공항철도 운행 중", "on"],
];

const MAGIC: [string, string][] = [["2027-01-06", "1.6(수)"], ["2027-01-09", "1.9(토)"], ["2027-01-13", "1.13(수)"], ["2027-01-16", "1.16(토)"]];

type Zoom = { src: string; alt: string; w: number; h: number };

export function ArkoneHome() {
  const [pid, setPid] = useState<ProductId>("apt");
  const [kinds, setKinds] = useState<Record<ProductId, string>>({ apt: PRODUCTS[0].first, officetel: PRODUCTS[1].first, commercial: PRODUCTS[2].first });
  const [sheet, setSheet] = useState(false);
  const [menu, setMenu] = useState(false);
  const [film, setFilm] = useState("");
  const [zoom, setZoom] = useState<Zoom | null>(null);
  const [year, setYear] = useState<2025 | 2026>(2026);
  const [saved, setSaved] = useState<Saved | null>(null);
  const [privacy, setPrivacy] = useState(false);
  const [magic, setMagic] = useState(MAGIC);

  const product = productOf(pid)!;
  const kind = product.kinds.find((k) => k.id === kinds[pid]) as Kind;
  const close = useCallback(() => setSheet(false), []);
  const keep = useCallback((v: Saved) => { saveReceipt(v); setSaved(v); }, []);
  const toProduct = () => document.getElementById("price")?.scrollIntoView({ block: "start" });

  // 상품 · 타입 직행 링크: /?product=officetel, /?product=apt&type=103B
  useEffect(() => {
    setSaved(loadSaved());
    const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
    setMagic(MAGIC.filter(([d]) => d >= today));
    const q = new URLSearchParams(location.search);
    const p = productOf(q.get("product"));
    if (!p) return;
    setPid(p.id);
    const type = (q.get("type") || "").toUpperCase();
    if (p.kinds.some((k) => k.id === type)) setKinds((v) => ({ ...v, [p.id]: type }));
    if (!location.hash) requestAnimationFrame(toProduct);
  }, []);

  const pick = (id: ProductId) => { setPid(id); requestAnimationFrame(toProduct); };
  const menuGo = () => setMenu(false);

  return (
    <div className="ah">
      <header className="ah-top">
        <p className="ah-strip">전 상품 선착순 분양 중 · 방문예약 필수</p>
        <div className="ah-top__r">
          <a href="#top" aria-label="청라 아크원 푸르지오 첫 화면"><img src="/landing-v1/img/prugio_logo_white.svg" alt="PRUGIO" width={112} height={19} /></a>
          <nav aria-label="바로가기" className={menu ? "is-open" : undefined} id="ah-menu">
            <a href="#price" onClick={menuGo}>분양가 · 평면</a>
            <a href="#where" onClick={menuGo}>위치</a>
            <a href="#around" onClick={menuGo}>주변</a>
            <a href="#line7" onClick={menuGo}>교통</a>
            <a href="#visit" onClick={menuGo}>방문 안내</a>
            <a className="ah-only-m" href="/compare">아파트 · 오피스텔 비교</a>
            <a className="ah-only-m" href="/visit">방문예약</a>
          </nav>
          <div className="ah-top__d">
            <a href={SITE_TEL_HREF}>{SITE_PHONE}</a>
            <button type="button" className="ah-btn" onClick={() => setSheet(true)}>방문고객등록</button>
          </div>
          <button type="button" className="ah-burger" aria-expanded={menu} aria-controls="ah-menu" aria-label={menu ? "메뉴 닫기" : "메뉴 열기"} onClick={() => setMenu(!menu)}><i /><i /></button>
        </div>
      </header>

      <main>
        <section className="ah-hero" id="top" aria-labelledby="ah-h1">
          <div className="ah-hero__m">
            <Film eager poster="/hero-kr/hero_pc.webp" posterMo="/hero-kr/hero_mo.webp" src="/hero-kr/hero_pc.mp4" srcMo="/hero-kr/hero_mo.mp4" w={1920} h={1152} alt="구름 위로 솟은 청라 아크원 푸르지오 단지 CG" />
          </div>
          <div className="ah-hero__c">
            <h1 id="ah-h1"><span>청라의 정점을 빛내는</span> 푸르지오의 완성 <b>청라 아크원 푸르지오</b></h1>
            <div className="ah-badges">
              <Badge src="/official/badge/hero_circle_01.v100.svg" label="분양가상한제 적용 단지" />
              <Badge src={`${P}/hero_circle_02.svg`} label="멀티 발코니" />
            </div>
          </div>
          <div className="ah-pick">
            {saved ? (
              <div className="ah-back" role="status">
                <p><b>방문고객등록 완료</b> 접수번호 {saved.receipt}</p>
                {saved.visit ? <p>방문예약 {saved.visit}</p> : <a href="/visit">방문 날짜 예약하기</a>}
              </div>
            ) : null}
            <h2>어떤 상품을 보고 오셨나요?</h2>
            {PRODUCTS.map((p) => (
              <button key={p.id} type="button" onClick={() => pick(p.id)}>
                <b>{p.tab}</b><span>{p.from}<small>{p.sub}</small></span><i aria-hidden="true" />
              </button>
            ))}
            <p className="ah-src">모집공고(2026.10.22) · 분양광고(2026.11.20) · 상가 가격표(2026.12.02) 기준. 확장비 · 옵션 별도. CG는 실제와 다를 수 있습니다.</p>
          </div>
        </section>

        <section className="ah-price" id="price" aria-labelledby="ah-price-t">
          <div className="ah-w">
            <h2 id="ah-price-t">얼마인가요?</h2>
            <div className="ah-tabs" role="tablist" aria-label="상품">
              {PRODUCTS.map((p) => (
                <button key={p.id} type="button" role="tab" id={`ah-tab-${p.id}`} aria-controls="ah-panel" aria-selected={p.id === pid} onClick={() => setPid(p.id)}>{p.tab}</button>
              ))}
            </div>
            <div id="ah-panel" role="tabpanel" aria-labelledby={`ah-tab-${pid}`} className="ah-panel">
              <div className={`ah-kinds is-${pid}`} role="group" aria-label="타입">
                {product.kinds.map((k) => (
                  <button key={k.id} type="button" aria-pressed={k.id === kind.id} onClick={() => setKinds((v) => ({ ...v, [pid]: k.id }))}>{pid === "commercial" ? k.name : k.id}</button>
                ))}
              </div>
              <div className="ah-cost">
                <p className="ah-cost__k"><b>{kind.name}</b> 선착순 분양 중</p>
                <p className="ah-cost__v">{kind.price.split("~").map((t, i) => <span key={i}>{i ? `~${t}` : t}</span>)}</p>
                <p>{kind.size}</p>
                <p>{kind.note}</p>
                {product.pay.length ? (
                  <dl className="ah-pay">{product.pay.map(([k, v]) => <div key={k} style={{ flexGrow: parseInt(v, 10) }}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                ) : null}
                <p className="ah-src">{product.terms}</p>
                <button type="button" className="ah-btn ah-only-d" onClick={() => setSheet(true)}>{product.tab} 방문고객등록</button>
                <a className="ah-link" href={product.more[1]}>{product.more[0]}</a>
              </div>
              <div className="ah-plan">
                <h3>{pid === "commercial" ? "점포는 이렇게 놓입니다" : "집 안은 이렇게 생겼습니다"}</h3>
                <button type="button" className="ah-plan__i" aria-label={`${kind.name} 그림 크게 보기`} onClick={() => setZoom({ src: kind.img, alt: `${kind.name} 평면`, w: kind.w, h: kind.h })}>
                  <img key={kind.img} src={kind.img} alt={kind.cap} width={kind.w} height={kind.h} loading="lazy" />
                  <span>크게 보기</span>
                </button>
                <p className="ah-src">{kind.cap}</p>
                {kind.film ? (
                  <button type="button" className="ah-film" onClick={() => setFilm(kind.film!.id)}>
                    <img src={kind.film.poster} alt="" width={720} height={405} loading="lazy" />
                    <span><i aria-hidden="true" />{kind.film.label}</span>
                  </button>
                ) : null}
                {kind.photos ? (
                  <>
                    <ul className="ah-photos" tabIndex={0} aria-label={`${kind.name} 견본주택 사진`}>
                      {kind.photos.map((p) => <li key={p.f}><img src={p.f} alt={`${kind.name} ${p.cap}`} width={p.w} height={p.h} loading="lazy" /><span>{p.cap}</span></li>)}
                    </ul>
                    <p className="ah-src">견본주택 연출 사진입니다. 유상옵션과 전시용 가구가 포함되어 실제 시공과 다를 수 있습니다.</p>
                  </>
                ) : null}
              </div>
            </div>
          </div>
        </section>

        <section className="ah-where" id="where" aria-labelledby="ah-where-t">
          <figure>
            <Film poster={`${P}/drone_200m.webp`} src={`${P}/drone_200m.mp4`} srcMo={`${P}/drone_200m_m.mp4`} w={1600} h={900} alt="상공 약 200m에서 본 청라국제업무단지 일대" />
            <figcaption>상공 약 200m 드론 실제 촬영. 재생 속도 4.5배.</figcaption>
          </figure>
          <div className="ah-w">
            <h2 id="ah-where-t">청라국제업무단지<br />M5블록에 짓습니다</h2>
            <p>인천광역시 서해구 청라동 86-1. 지하 5층~지상 49층, 6개 동 규모입니다.</p>
            <dl>
              <div><dt>아파트</dt><dd>868<small>세대</small></dd></div>
              <div><dt>오피스텔</dt><dd>987<small>실</small></dd></div>
              <div><dt>입주예정</dt><dd>2031.08</dd></div>
            </dl>
          </div>
        </section>

        <section className="ah-near" id="around" aria-labelledby="ah-near-t">
          <div className="ah-w">
            <h2 id="ah-near-t">스타필드 청라,<br />얼마나 지었을까요?</h2>
            <div className="ah-then">
              <div className="ah-then__v" data-y={year}>
                <div><Film play={year === 2025} poster={`${P}/star_180m.webp`} posterMo={`${P}/star_180m_m.webp`} src={`${P}/star_180m.mp4`} srcMo={`${P}/star_180m_m.mp4`} w={1600} h={900} alt="2025년 7월 스타필드 청라 공사 현장" /></div>
                <div><Film play={year === 2026} poster="/hero-kr/star_dse.webp" posterMo="/hero-kr/star_dse_m.webp" src="/hero-kr/star_dse.mp4" srcMo="/hero-kr/star_dse_m.mp4" w={1280} h={720} alt="2026년 12월 돔 지붕이 올라간 스타필드 청라 공사 현장" /></div>
              </div>
              <div className="ah-seg" role="group" aria-label="촬영 시점">
                <button type="button" aria-pressed={year === 2025} onClick={() => setYear(2025)}>2025년 7월</button>
                <button type="button" aria-pressed={year === 2026} onClick={() => setYear(2026)}>2026년 12월</button>
              </div>
              <p className="ah-src">2025.7.23 드론 촬영 / 영상 드세담(D-SeDam) 2026.12.28 촬영. 두 영상은 촬영 위치가 다릅니다.</p>
            </div>
            <div className="ah-facts">
              <div>
                <h3>돔구장과 쇼핑몰을 함께 짓습니다</h3>
                <p><b>공사 중 · 2028년 개장 예정</b></p>
                <p>돔구장은 2만 1,000석 규모로 계획되어 있고, 공정률은 62%로 보도되었습니다.</p>
                <p className="ah-src">인천광역시 보도자료 2026.01.13, 이투데이 2026.12.22. 좌석 수를 2만 3,000석으로 전한 보도도 있습니다.</p>
              </div>
              <div className="ah-asan">
                <img src="/landing-v1/img/infra_asan.jpg" alt="서울아산청라병원 조감도" width={520} height={550} loading="lazy" />
                <div>
                  <h3>스타필드 남쪽 블록에는<br />서울아산청라병원</h3>
                  <p><b>공사 중 · 2029년 예정</b></p>
                  <p>2025년 12월 29일 착공한 약 800병상 규모의 종합병원입니다.</p>
                  <p className="ah-src">인천광역시 보도자료 2025.12.30. 조감도로 실제와 다를 수 있습니다.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="ah-rail" id="line7" aria-labelledby="ah-rail-t">
          <div className="ah-w">
            <div>
              <h2 id="ah-rail-t">7호선은 지금<br />땅속에서 짓고 있습니다</h2>
              <p><b>건설 중 · 개통시기 미정</b></p>
              <figure>
                <img src={`${P}/l7_2.webp`} alt="7호선 청라연장선 2공구 본선터널 내부" width={1100} height={825} loading="lazy" />
                <figcaption>2공구 본선터널. 인천광역시 도시철도건설본부 2026.12 · 공공누리 제1유형</figcaption>
              </figure>
            </div>
            <ol>{STATIONS.map(([n, s, c]) => <li key={n} className={c ? `is-${c}` : undefined}><b>{n}</b><span>{s}</span></li>)}</ol>
            <ul className="ah-roads">
              <li><b>청라하늘대교</b><span>2026.1.5 개통</span></li>
              <li><b>GTX-D · E</b><span>계획안 · 시기 미정</span></li>
            </ul>
            <p className="ah-src">대도시권광역교통위원회 고시 제2022-01호, 제5차 국가철도망 구축계획(안) 공청회 2026.12.4. 역 이름 · 노선 · 시기는 바뀌거나 취소될 수 있습니다.</p>
          </div>
        </section>

        <section className="ah-visit" id="visit" aria-labelledby="ah-visit-t">
          <div className="ah-w">
            <div className="ah-visit__a">
              <h2 id="ah-visit-t">남아 있는 동 · 호는<br />모델하우스에서 확인합니다</h2>
              <ol>
                <li><b>방문고객등록</b><span>연락처를 남깁니다</span></li>
                <li><b>방문예약</b><span>이어서 오실 날짜를 고릅니다</span></li>
                <li><b>방문</b><span>받으신 문자를 입구에서 보여 주세요</span></li>
              </ol>
              <button type="button" className="ah-btn" onClick={() => setSheet(true)}>방문고객등록</button>
              <a className="ah-link" href="/visit">이미 등록하셨다면 방문예약만 하기</a>
              <p className="ah-coupon">방문예약 후 모델하우스 방문 시 <b>스타벅스 커피 쿠폰 증정</b></p>
            </div>
            <figure>
              <img src="/landing-v1/img/visit_map.jpg" alt="청라 아크원 푸르지오 현장과 견본주택 약도" width={1120} height={600} loading="lazy" />
              <figcaption>모델하우스 약도. 별도 공지 시까지 운영합니다.</figcaption>
            </figure>
            {magic.length ? (
              <aside>
                <h3>어린이 마술학교</h3>
                <p className="ah-magic">{magic.map(([d, l]) => <span key={d}>{l}</span>)}</p>
                <p>6~10세 어린이, 회당 40명. 사전예약이 필요합니다.</p>
                <a className="ah-link" href={SITE_TEL_HREF}>전화로 사전예약 {SITE_PHONE}</a>
                <p className="ah-src">일정은 운영사정에 따라 바뀔 수 있습니다.</p>
              </aside>
            ) : null}
          </div>
        </section>
      </main>

      <footer className="ah-foot">
        <div className="ah-w">
          <p><button type="button" onClick={() => setFilm(YOUTUBE_ID)}>청라 아크원 홍보영상</button><button type="button" onClick={() => setPrivacy(true)}>개인정보처리방침</button></p>
          <p>시행 ㈜청라스마트시티 : 인천광역시 연수구 센트럴로 263, 8층 9호(송도동, 송도국제업무단지 C8-2블럭 업무복합시설) · 사업자등록번호 866-88-02497<br />시공 (주)대우건설 : 서울특별시 중구 을지로 170 · 사업자등록번호 104-81-58180</p>
          <p>분양 현황은 {AS_OF} 기준입니다. CG와 이미지컷은 이해를 돕기 위한 것으로 실제와 다를 수 있습니다. 개발계획은 관계기관 사정에 따라 바뀌거나 취소될 수 있습니다. 자세한 내용은 사업주체의 입주자모집공고와 분양광고를 확인해 주세요.</p>
          <p>© HUMANE KOREA</p>
        </div>
      </footer>

      <div className="ah-bar">
        <a href={SITE_TEL_HREF}><small>전화 상담</small>{SITE_PHONE}</a>
        <button type="button" onClick={() => setSheet(true)}>방문고객등록</button>
      </div>

      {sheet ? <ArkoneSheet product={pid} onProduct={setPid} onClose={close} onSaved={keep} /> : null}
      {film ? <YoutubeModal id={film} title="청라 아크원 푸르지오 영상" onClose={() => setFilm("")} /> : null}
      {zoom ? (
        <div className="ah-zoom" role="dialog" aria-modal="true" aria-label={zoom.alt} onClick={() => setZoom(null)}>
          <button type="button" autoFocus aria-label="닫기">×</button>
          <div><img src={zoom.src} alt={zoom.alt} width={zoom.w} height={zoom.h} /></div>
        </div>
      ) : null}
      {privacy ? <PrivacyModal onClose={() => setPrivacy(false)} /> : null}
    </div>
  );
}
