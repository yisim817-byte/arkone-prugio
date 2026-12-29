/* ARK-1226-FCFSALL: 2026-12-27부터 전 상품 선착순 분양. 판매 상태 문장은 이 파일 한 곳에서만 고친다. */
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import { AS_OF } from "@/lib/sales-switch";

export { AS_OF };

export const AS_OF_ISO = AS_OF.replaceAll(".", "-");

const readUrl = createIsomorphicFn()
  .server(() => getRequestUrl({ xForwardedHost: true }).href)
  .client(() => window.location.href);

/** 지금 주소의 쿼리(서버·브라우저 공통) */
export function searchParams(): URLSearchParams {
  try {
    return new URL(readUrl()).searchParams;
  } catch {
    return new URLSearchParams();
  }
}

/** 일정·청약 안내 페이지 공통 문장 */
export const NOW_SENTENCE = "아파트 잔여 세대 전 타입, 오피스텔, 상업시설을 선착순으로 분양하고 있습니다. 분양받을 수 있는 동 · 호 · 점포는 모델하우스 방문 상담 때 안내합니다.";
/** 오피스텔 문장 */
export const OT_NOW = "오피스텔은 선착순으로 분양하고 있습니다. 분양받을 수 있는 타입 · 호실은 모델하우스 방문 상담 때 안내합니다.";
/** 103㎡B 문장 */
export const B103_NOW = "103㎡B를 포함한 아파트 잔여 세대 전 타입을 선착순으로 분양하고 있습니다. 분양받을 수 있는 동 · 호는 모델하우스 방문 상담 때 안내합니다.";
/** 방문 고지 */
export const VISIT_RULE = "모델하우스 방문은 방문예약 필수입니다";
