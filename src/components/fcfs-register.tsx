import { useEffect, useRef } from "react";

// 아파트 선착순 참여 고객등록 위젯(public/fcfs/fcfs.js) 마운트. 회사 4개 사이트가 같은 위젯을 쓴다.
// 이름·휴대전화만 받는다. 접수·담당자 배정·등록 문자는 Supabase edge function arkone-fcfs-submit.

type FcfsInstance = { destroy: () => void };
type FcfsApi = { mount: (el: HTMLElement) => FcfsInstance | null };

declare global {
  interface Window {
    FCFS?: FcfsApi;
  }
}

export const FCFS_CSS = "/fcfs/fcfs.css?v=1";
const FCFS_JS = "/fcfs/fcfs.js?v=1";

let loading: Promise<FcfsApi> | null = null;

function loadFcfs(): Promise<FcfsApi> {
  if (window.FCFS) return Promise.resolve(window.FCFS);
  if (loading) return loading;
  loading = new Promise<FcfsApi>((resolve, reject) => {
    if (!document.querySelector('link[href^="/fcfs/fcfs.css"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = FCFS_CSS;
      document.head.appendChild(link);
    }
    const s = document.createElement("script");
    s.src = FCFS_JS;
    s.async = true;
    s.onload = () => (window.FCFS ? resolve(window.FCFS) : reject(new Error("FCFS missing")));
    s.onerror = () => {
      loading = null;
      reject(new Error("fcfs.js load failed"));
    };
    document.head.appendChild(s);
  });
  return loading;
}

export function FcfsRegister() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let inst: FcfsInstance | null = null;
    let cancelled = false;
    loadFcfs()
      .then((api) => {
        if (!cancelled && ref.current) inst = api.mount(ref.current);
      })
      .catch(() => {
        if (!cancelled && ref.current) {
          ref.current.textContent = "등록 화면을 불러오지 못했습니다. 잠시 후 다시 열어 주시거나 1833-3872로 문의해 주세요.";
        }
      });
    return () => {
      cancelled = true;
      inst?.destroy();
    };
  }, []);
  return <div ref={ref} className="fcfs-host" style={{ minHeight: 560 }} />;
}
