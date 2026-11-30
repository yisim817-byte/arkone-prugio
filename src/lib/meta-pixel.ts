// 2026-12-01 PM 지시: 메타 광고(웹사이트 방문자 늘리기) 성과 측정용 메타 픽셀.
// 픽셀 ID 2876685346018883 (메타 광고 계정의 통합 픽셀).
// 개인정보(이름·전화번호·생년월일)는 어떤 이벤트에도 넣지 않는다. 상품 구분·폼 종류만 보낸다.

export const META_PIXEL_ID = "2876685346018883";

/**
 * 메타 기본 코드. 로컬 개발 화면(localhost·127.0.0.1)에서는 켜지지 않는다.
 * 첫 화면의 PageView 는 여기서 보내고, 이후 화면 이동은 MetaPixelTracker 가 보낸다.
 */
export const META_PIXEL_BOOTSTRAP = `(function(){var h=location.hostname;if(h==="localhost"||h==="127.0.0.1"||h==="[::1]")return;
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${META_PIXEL_ID}');fbq('track','PageView');})();`;

type Fbq = (...args: unknown[]) => void;

/** 표준 이벤트 전송. 픽셀이 없거나 막혀 있으면 아무 일도 하지 않는다. */
export function trackPixel(event: "PageView" | "Lead" | "Contact", params?: Record<string, string>) {
  try {
    if (typeof window === "undefined") return;
    const fbq = (window as unknown as { fbq?: Fbq }).fbq;
    if (typeof fbq !== "function") return;
    if (params) fbq("track", event, params);
    else fbq("track", event);
  } catch {
    /* 추적 실패가 화면 동작을 막지 않게 한다 */
  }
}
