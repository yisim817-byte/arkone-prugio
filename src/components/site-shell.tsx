import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PrivacyModal } from "@/components/privacy-modal";
import { SubVisual } from "@/components/sub-visual";
import { SoonPopups } from "@/components/soon-popups";
import { SITE_TEL_HREF } from "@/lib/site-data";
import { aptMode } from "@/lib/sales-state";

type Props = {
  children: ReactNode;
  home?: boolean;
  path?: string;
};

export function SiteShell({ children, home, path }: Props) {
  const [privacy, setPrivacy] = useState(false);

  return (
    <div className={home ? "home-wrap main_wrap" : "sub-wrap"}>
      <SiteHeader home={home} />
      {path && path !== "/register" ? <SubVisual path={path} /> : null}
      {children}
      <SiteFooter onPrivacy={() => setPrivacy(true)} />
      {privacy ? <PrivacyModal onClose={() => setPrivacy(false)} /> : null}
      <SoonPopups />
      {/* 작업지시서 30: 첫 화면 팝업은 /ark-popup-wo30.js. OtPopups·PreregPopup 은 파일을 두고 렌더만 끈다. */}
      <nav className="quick-mo" aria-label="빠른 메뉴">
        <Link to="/visit">방문예약</Link>
        {aptMode() === "fcfs" ? <Link to="/fcfs">선착순 참여등록</Link> : <Link to="/register">관심고객등록</Link>}
        <a href={SITE_TEL_HREF}>전화 1833-3872</a>
      </nav>
    </div>
  );
}
