import { StrictMode, startTransition } from "react";
import { hydrateRoot } from "react-dom/client";
import { StartClient } from "@tanstack/react-start/client";

/**
 * 2027-01-02: 화면 조각(JS) 파일을 하나라도 못 받으면 서버가 보낸 본문을 그대로 둔다.
 * 기본 진입점은 이때 본문을 「Something went wrong」으로 바꾸며, 구글이 그 화면을 색인해
 * /pages/premium 에서 BreadcrumbList 본문(itemListElement)이 사라진 적이 있다(2026-12-25 크롤링).
 */
async function start() {
  const urls = [...document.querySelectorAll<HTMLLinkElement>('link[rel="modulepreload"]')].map((l) => l.href);
  try {
    await Promise.all(urls.map((url) => import(/* @vite-ignore */ url)));
  } catch (error) {
    console.error("[client] page script failed to load; keeping server HTML", error);
    // 배포 직후 옛 파일을 찾는 경우를 위해 주소마다 한 번만 새로 읽는다.
    try {
      const key = `chunk_reload:${location.pathname}`;
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, "1");
        location.reload();
      }
    } catch {
      // 저장소를 못 쓰면 새로 읽지 않는다(무한 반복 방지).
    }
    return;
  }
  startTransition(() => {
    hydrateRoot(
      document,
      <StrictMode>
        <StartClient />
      </StrictMode>,
    );
  });
}

void start();
