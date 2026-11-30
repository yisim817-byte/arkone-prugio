import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { trackPixel } from "@/lib/meta-pixel";

/**
 * 메타 픽셀 보조 추적(2026-12-01).
 * - 화면 이동(SPA) 때마다 PageView. 첫 화면은 기본 코드가 이미 보냈으므로 건너뛴다.
 * - 전화 링크(tel:) 클릭 시 Contact. 정적 스크립트가 만든 전화 버튼도 잡도록 문서 전체에서 받는다.
 */
export function MetaPixelTracker() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    trackPixel("PageView");
  }, [pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const link = target?.closest?.('a[href^="tel:"]');
      if (link) trackPixel("Contact", { content_name: "phone_1833" });
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
