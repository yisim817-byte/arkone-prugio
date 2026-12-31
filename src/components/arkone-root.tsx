import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { isArkoneHost } from "@/lib/seo-host";
import { keepEntry } from "@/lib/entry-track";

/** 처음 들어온 화면에서 바로 유입 표식을 남긴다. */
export function ArkoneEntry() {
  useEffect(keepEntry, []);
  return null;
}

/** 공용 팝업 · 상단 띠 스크립트. arkone-prugio.site 첫 화면은 히어로와 상품 고르기를 가리지 않게 싣지 않는다. */
export function SharedOverlays() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [skip] = useState(() => isArkoneHost() && pathname === "/");
  if (skip) return null;
  return (
    <>
        <script src="/ark-popup-wo30.js?v=20261231b" defer />
        <script src="/plan-open-bar.js?v=20261231" data-mode="hq" data-phone="1833-3872" data-ot="/pages/officetel" defer />
    </>
  );
}
