/** 유입 표식 보관. 어느 화면으로 들어와도 등록 · 방문예약까지 같은 값이 따라간다(세션 저장, 먼저 들어온 값 유지).
 *  키 이름은 register-form.tsx · fcfs.js · visit-form.tsx 가 읽는 것과 같다. */
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

export function keepEntry() {
  try {
    const q = new URLSearchParams(window.location.search);
    for (const k of UTM) {
      const v = q.get(k);
      if (v && !sessionStorage.getItem(k)) sessionStorage.setItem(k, v.slice(0, 120));
    }
    const src = q.get("src");
    if (src && !sessionStorage.getItem("utm_content")) sessionStorage.setItem("utm_content", src.slice(0, 120));
    if (!sessionStorage.getItem("prereg_first_visit_at")) sessionStorage.setItem("prereg_first_visit_at", new Date().toISOString());
  } catch { /* 저장이 막힌 브라우저에서는 표식 없이 접수한다 */ }
}

const read = (k: string) => { try { return sessionStorage.getItem(k) || ""; } catch { return ""; } };

export function entryFields() {
  return {
    utm_source: read("utm_source"),
    utm_medium: read("utm_medium"),
    utm_campaign: read("utm_campaign"),
    utm_content: read("utm_content"),
    utm_term: read("utm_term"),
    referrer: document.referrer || "",
    first_visit_at: read("prereg_first_visit_at"),
  };
}
