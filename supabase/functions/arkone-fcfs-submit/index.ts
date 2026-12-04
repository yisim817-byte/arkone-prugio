// arkone-fcfs-submit — 청라 아크원 푸르지오 아파트 「선착순 참여 고객등록」 접수 (회사 4개 사이트 공통)
// v1 (2026-12-04, PM 지시): 이름·휴대전화만 받는다. 담당자를 순번으로 배정하고 고객에게 등록 확인 문자를 보낸다.
//   저장: arkone_prereg(기존 사전고객등록 표)에 fcfs_at·fcfs_count·assigned_staff·assigned_at 열로 기록.
//         같은 번호가 이미 사전등록돼 있으면 새 행을 만들지 않고 그 행에 선착순 참여를 표시한다.
//   담당자: arkone_config.fcfs_staff_roster(쉼표 구분 이름) → DB 함수 arkone_fcfs_assign(행 id) 가 순번으로 1명 배정(한 번 배정되면 유지).
//   고객 문자: arkone_config.fcfs_sms_enabled='true' 일 때만. 문구 fcfs_sms_text({name} {staff} {receipt} {tel}). 정보성 안내만.
//              미리보기(Preview Origin) 접수는 fcfs_sms_test_phones 에 있는 번호에만 보낸다.
//   관리자 알림: 기존과 같은 카카오 나에게 보내기 + 관리자 메일(설정이 켜져 있을 때).
//   문자·알림은 접수 1건당 1회(kakao_message_logs 고유키 registration_id+recipient_type+message_type).
// 고객정보·직원 연락처는 코드에 적지 않는다.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const SB_URL = Deno.env.get("SUPABASE_URL")!;
const SB_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const TBL = "arkone_prereg";
const CFG = "arkone_kakao_cfg";
const CFG_MAIN = "arkone_config";
const KLOG = "arkone_kakao_log";
const MLOG = "kakao_message_logs";
const LINK = "https://www.xn--oi2bj1bg5twzasy72kx8fj1ipxj.site/";
const PHONE_CHANNEL_SITE = "전화상담-직원입력";
const FCFS_PAGE = "/fcfs?product=apt&src=fcfs";
const SOLAPI_URL = "https://api.solapi.com/messages/v4/send-many/detail";
const DEFAULT_SMS_TEXT = "[청라아크원] {name}님 아파트 선착순 참여 등록 완료. 담당 {staff}. 문의 {tel}";

const PROD_ORIGINS: Record<string, string> = {
  "https://www.xn--oi2bj1bg5twzasy72kx8fj1ipxj.site": "청라아크원푸르지오.site",
  "https://xn--oi2bj1bg5twzasy72kx8fj1ipxj.site": "청라아크원푸르지오.site",
  "https://www.xn--oi2bj1bo0vusd6seb8o.site": "청라푸르지오.site",
  "https://xn--oi2bj1bo0vusd6seb8o.site": "청라푸르지오.site",
  "https://www.xn--2w2b19sita0u67iz2mi7g.site": "아크원푸르지오.site",
  "https://xn--2w2b19sita0u67iz2mi7g.site": "아크원푸르지오.site",
  "https://www.arkone-prugio.site": "arkone-prugio.site",
  "https://arkone-prugio.site": "arkone-prugio.site",
};
const TEST_ORIGIN = /^https:\/\/[a-z0-9-]+-yisim817-6215s-projects\.vercel\.app$/;
const RRN = /(\d{6}\s*-?\s*[1-8]\d{6})|(\d{13})/;

function originInfo(origin: string | null) {
  if (!origin) return null;
  if (PROD_ORIGINS[origin]) return { origin, label: PROD_ORIGINS[origin], test: false };
  if (TEST_ORIGIN.test(origin)) return { origin, label: new URL(origin).hostname, test: true };
  return null;
}

function cors(origin: string | null): Record<string, string> {
  const info = originInfo(origin);
  const base: Record<string, string> = { Vary: "Origin" };
  if (!info) return base;
  return {
    ...base,
    "Access-Control-Allow-Origin": info.origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type",
    "Access-Control-Max-Age": "600",
  };
}

function reply(origin: string | null, status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors(origin), "Content-Type": "application/json; charset=utf-8" },
  });
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[<>]/g, "").trim().slice(0, max) : "");

function phoneOf(v: unknown): string | null {
  const d = typeof v === "string" ? v.replace(/\D/g, "") : "";
  if (!/^010\d{8}$/.test(d)) return null;
  return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
}

function maskPhone(v: unknown): string | null {
  const p = phoneOf(v);
  return p ? `${p.slice(0, 3)}-****-${p.slice(-4)}` : null;
}

function isoOrNull(v: unknown): string | null {
  if (typeof v !== "string" || !v) return null;
  const t = new Date(v);
  return isNaN(t.getTime()) ? null : t.toISOString();
}

async function rest(path: string, init: RequestInit = {}) {
  return await fetch(`${SB_URL}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: SB_KEY,
      Authorization: `Bearer ${SB_KEY}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });
}

function kst(iso: string) {
  const k = new Date(new Date(iso).getTime() + 9 * 3600 * 1000);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(k.getUTCMonth() + 1)}.${p(k.getUTCDate())} ${p(k.getUTCHours())}:${p(k.getUTCMinutes())}`;
}

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return Promise.race([p, new Promise<T>((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);
}

function background(p: Promise<unknown>) {
  // deno-lint-ignore no-explicit-any
  const rt = (globalThis as any).EdgeRuntime;
  if (rt?.waitUntil) rt.waitUntil(p);
  else p.catch(() => {});
}

async function config(keys: string[]): Promise<Record<string, string>> {
  const r = await rest(`${CFG_MAIN}?select=key,value&key=in.(${keys.join(",")})`);
  const cfg: Record<string, string> = {};
  if (r.ok) for (const x of (await r.json()) ?? []) if (x.value) cfg[x.key] = String(x.value).trim();
  return cfg;
}

// ---------- 발송 기록(1건당 1회) ----------
async function claimMessage(row: Record<string, unknown>, recipientType: "ADMIN" | "CUSTOMER", messageType: string, provider: string) {
  const id = String(row.id ?? "");
  if (!id) return null;
  const r = await rest(`${MLOG}?on_conflict=registration_id,recipient_type,message_type`, {
    method: "POST",
    headers: { Prefer: "resolution=ignore-duplicates,return=representation" },
    body: JSON.stringify({
      registration_id: id,
      recipient_type: recipientType,
      recipient_phone: maskPhone(recipientType === "ADMIN" ? null : row.phone),
      provider,
      message_type: messageType,
      status: "PENDING",
    }),
  });
  if (!r.ok) {
    console.error("[arkone-fcfs-submit] message log claim failed", r.status);
    return null;
  }
  const rows = await r.json();
  return rows?.[0]?.id ? String(rows[0].id) : null;
}

async function finishMessage(logId: string, status: "SENT" | "FAILED" | "SKIPPED", code?: string, providerId?: string, errMsg?: string) {
  const now = new Date().toISOString();
  await rest(`${MLOG}?id=eq.${encodeURIComponent(logId)}`, {
    method: "PATCH",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({
      status,
      ...(status === "SENT" ? { sent_at: now } : {}),
      ...(status === "FAILED" ? { failed_at: now } : {}),
      ...(code ? { error_code: code, error_message: (errMsg || code).slice(0, 200) } : {}),
      ...(providerId ? { provider_message_id: providerId.slice(0, 100) } : {}),
    }),
  });
}

// ---------- 관리자 알림: 카카오 나에게 보내기 ----------
async function kakao(row: Record<string, unknown>, text: string) {
  const id = String(row.id ?? "");
  let ok = false;
  let detail = "";
  try {
    const cr = await rest(`${CFG}?select=key,value`);
    const cfg: Record<string, string> = {};
    for (const r of (await cr.json()) ?? []) if (r.value) cfg[r.key] = String(r.value).trim();
    if (!cfg.rest_key || !cfg.refresh_token) throw new Error("not configured");
    const form: Record<string, string> = { grant_type: "refresh_token", client_id: cfg.rest_key, refresh_token: cfg.refresh_token };
    if (cfg.client_secret) form.client_secret = cfg.client_secret;
    const tr = await fetch("https://kauth.kakao.com/oauth/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=utf-8" },
      body: new URLSearchParams(form),
    });
    const tk = await tr.json();
    if (!tr.ok || !tk.access_token) throw new Error(`token_http_${tr.status}`);
    if (tk.refresh_token) {
      await rest(`${CFG}?key=eq.refresh_token`, {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ value: String(tk.refresh_token), updated_at: new Date().toISOString() }),
      });
    }
    const sr = await fetch("https://kapi.kakao.com/v2/api/talk/memo/default/send", {
      method: "POST",
      headers: { Authorization: `Bearer ${tk.access_token}`, "Content-Type": "application/x-www-form-urlencoded;charset=utf-8" },
      body: new URLSearchParams({
        template_object: JSON.stringify({
          object_type: "text",
          text: text.slice(0, 200),
          link: { web_url: LINK, mobile_web_url: LINK },
          button_title: "현장 홈페이지",
        }),
      }),
    });
    ok = sr.ok;
    if (!ok) await sr.text();
    detail = ok ? "fcfs sent" : `fcfs send failed: http_${sr.status}`;
  } catch (e) {
    detail = `fcfs error: ${String(e).slice(0, 80)}`;
  }
  await rest(KLOG, { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ lead_id: id || null, ok, detail }) });
  return { ok, detail };
}

async function sendAdminKakao(row: Record<string, unknown>, text: string) {
  const logId = await claimMessage(row, "ADMIN", "FCFS_REGISTRATION", "kakao_memo_self");
  if (!logId) return;
  const result = await kakao(row, text);
  await finishMessage(logId, result.ok ? "SENT" : "FAILED", result.ok ? undefined : "ADMIN_KAKAO_SEND_FAILED");
}

// ---------- 관리자 알림: 메일 (기존 사전등록과 같은 경로·설정) ----------
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function emailHtml(text: string): string {
  const lines = text.split("\n");
  const rows = lines.slice(1).filter((l) => l && !/^─+$/.test(l)).map((l) => {
    const m = l.match(/^(\S+)\s{2,}([\s\S]*)$/);
    return m
      ? `<tr><td style="padding:6px 12px 6px 0;color:#6b7b76;white-space:nowrap;vertical-align:top">${esc(m[1])}</td><td style="padding:6px 0;font-weight:600">${esc(m[2])}</td></tr>`
      : `<tr><td colspan="2" style="padding:6px 0;font-weight:600">${esc(l)}</td></tr>`;
  }).join("\n");
  return `<div style="font-family:Arial,sans-serif;line-height:1.6;color:#18332d;max-width:560px">\n<h2 style="font-size:17px;margin:0 0 14px">${esc(lines[0] ?? "")}</h2>\n<table style="border-collapse:collapse;font-size:15px">\n${rows}\n</table>\n<p style="margin-top:22px;font-size:12px;color:#8a8a8a">개인정보 포함 - 외부 전달 금지. 원본은 접수 DB(arkone_prereg)입니다.</p>\n</div>`;
}

async function sendViaGas(cfg: Record<string, string>, to: string[], subject: string, text: string, html: string) {
  const r = await fetch(cfg.gas_mail_url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ secret: cfg.gas_mail_secret || "", to: to.join(","), subject, text, html }),
    redirect: "manual",
  });
  if (r.status >= 300 && r.status < 400) {
    const loc = r.headers.get("location") || "";
    try { await r.body?.cancel(); } catch { /* ignore */ }
    if (!loc) throw new Error("gas_no_location");
    const r2 = await withTimeout(fetch(loc), 12000);
    const t2 = (await r2.text()).trim();
    if (t2 !== "ok") throw new Error(`gas_result_${r2.status}`);
    return;
  }
  const t = (await r.text()).trim();
  if (!r.ok || t !== "ok") throw new Error(`gas_http_${r.status}`);
}

async function sendAdminEmail(row: Record<string, unknown>, text: string) {
  const logId = await claimMessage(row, "ADMIN", "FCFS_REGISTRATION_EMAIL", "admin_email");
  if (!logId) return;
  try {
    const cfg = await config(["prereg_email_enabled", "prereg_email_to", "gas_mail_url", "gas_mail_secret"]);
    const to = (cfg.prereg_email_to || "").split(",").map((s) => s.trim()).filter(Boolean);
    if (cfg.prereg_email_enabled !== "true" || !to.length) return await finishMessage(logId, "SKIPPED", "EMAIL_DISABLED");
    if (!cfg.gas_mail_url) return await finishMessage(logId, "SKIPPED", "EMAIL_NOT_CONFIGURED");
    const subject = `[선착순 참여] ${row.name ?? ""} · ${row.receipt_no ?? ""}`.slice(0, 150);
    await withTimeout(sendViaGas(cfg, to, subject, text, emailHtml(text)), 30000);
    await finishMessage(logId, "SENT", undefined, "google_apps_script");
  } catch (e) {
    const msg = String(e).replace(/[\r\n]+/g, " ").slice(0, 160);
    console.error("[arkone-fcfs-submit] email error", msg);
    await finishMessage(logId, "FAILED", "ADMIN_EMAIL_FAILED", "google_apps_script", msg);
  }
}

// ---------- 고객 등록 확인 문자 (SOLAPI, 대표번호 발신) ----------
function telDisplay(d: string): string {
  if (/^1\d{7}$/.test(d)) return `${d.slice(0, 4)}-${d.slice(4)}`;
  if (/^0\d{8,10}$/.test(d)) return `${d.slice(0, 3)}-${d.slice(3, -4)}-${d.slice(-4)}`;
  return d;
}

async function solapiAuth(key: string, secret: string): Promise<string> {
  const date = new Date().toISOString();
  const salt = crypto.randomUUID().replace(/-/g, "");
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(date + salt)));
  const hex = Array.from(sig, (b) => b.toString(16).padStart(2, "0")).join("");
  return `HMAC-SHA256 apiKey=${key}, date=${date}, salt=${salt}, signature=${hex}`;
}

async function sendCustomerSms(row: Record<string, unknown>, test: boolean) {
  const logId = await claimMessage(row, "CUSTOMER", "FCFS_REGISTRATION", "solapi_sms");
  if (!logId) return;
  try {
    const cfg = await config(["fcfs_sms_enabled", "fcfs_sms_text", "fcfs_sms_test_phones", "solapi_api_key", "solapi_api_secret", "customer_sms_from"]);
    if (cfg.fcfs_sms_enabled !== "true") return await finishMessage(logId, "SKIPPED", "FCFS_SMS_DISABLED");
    const to = String(row.phone ?? "").replace(/\D/g, "");
    if (test) {
      const allow = (cfg.fcfs_sms_test_phones || "").split(",").map((s) => s.replace(/\D/g, "")).filter(Boolean);
      if (!allow.includes(to)) return await finishMessage(logId, "SKIPPED", "FCFS_SMS_TEST_NOT_ALLOWED");
    }
    const from = (cfg.customer_sms_from || "").replace(/\D/g, "");
    if (!cfg.solapi_api_key || !cfg.solapi_api_secret || !from) return await finishMessage(logId, "SKIPPED", "FCFS_SMS_NOT_CONFIGURED");
    if (!/^010\d{8}$/.test(to)) return await finishMessage(logId, "SKIPPED", "FCFS_SMS_BAD_PHONE");
    const text = (cfg.fcfs_sms_text || DEFAULT_SMS_TEXT)
      .replaceAll("{name}", String(row.name ?? "").slice(0, 20))
      .replaceAll("{staff}", String(row.assigned_staff || "분양상담팀").slice(0, 20))
      .replaceAll("{receipt}", String(row.receipt_no ?? ""))
      .replaceAll("{tel}", telDisplay(from))
      .slice(0, 1000);
    const r = await withTimeout(fetch(SOLAPI_URL, {
      method: "POST",
      headers: { Authorization: await solapiAuth(cfg.solapi_api_key, cfg.solapi_api_secret), "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [{ to, from, text }], allowDuplicates: false, showMessageList: true }),
    }), 15000);
    const body = await r.json().catch(() => ({}));
    // deno-lint-ignore no-explicit-any
    const failed: any[] = Array.isArray(body?.failedMessageList) ? body.failedMessageList : [];
    if (!r.ok || failed.length) {
      const f = failed[0] ?? {};
      const code = String(f.statusCode ?? body?.errorCode ?? `http_${r.status}`).slice(0, 40);
      return await finishMessage(logId, "FAILED", `FCFS_SMS_${code}`, String(body?.groupInfo?._id ?? ""), String(f.statusMessage ?? body?.errorMessage ?? ""));
    }
    await finishMessage(logId, "SENT", undefined, String(body?.messageList?.[0]?.messageId ?? body?.groupInfo?._id ?? "solapi"));
  } catch (e) {
    const msg = String(e).replace(/[\r\n]+/g, " ").slice(0, 160);
    console.error("[arkone-fcfs-submit] customer sms error", msg);
    await finishMessage(logId, "FAILED", "FCFS_SMS_ERROR", undefined, msg);
  }
}

function adminText(row: Record<string, unknown>, label: string, test: boolean, existing: boolean): string {
  const utm = [row.utm_source, row.utm_campaign].filter(Boolean).join("/").slice(0, 20);
  return (
    `${test ? "[테스트] " : ""}[선착순 참여${existing ? "·기존 사전등록" : ""}] 청라 아크원 푸르지오 아파트\n` +
    `───────────\n` +
    `연락처  ${row.phone}\n` +
    `이름  ${row.name}\n` +
    `담당  ${row.assigned_staff || "미배정(명단 없음)"}\n` +
    `접수  ${kst(String(row.fcfs_at ?? row.created_at))} · ${row.receipt_no}\n` +
    `광고수신  ${row.consent_marketing ? "O" : "X"}\n` +
    `유입  ${(test ? "preview" : label) + (utm ? " · " + utm : "")}`
  );
}

async function assignStaff(id: string): Promise<string | null> {
  const r = await rest("rpc/arkone_fcfs_assign", { method: "POST", body: JSON.stringify({ p_id: id }) });
  if (!r.ok) {
    console.error("[arkone-fcfs-submit] assign failed", r.status);
    return null;
  }
  const v = await r.json().catch(() => null);
  return typeof v === "string" && v ? v : null;
}

const COLS = "id,receipt_no,created_at,name,phone,consent_marketing,utm_source,utm_campaign,fcfs_at,fcfs_count,assigned_staff";

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  const info = originInfo(origin);
  if (req.method === "OPTIONS") return new Response(null, { status: info ? 204 : 403, headers: cors(origin) });
  if (req.method !== "POST") return reply(origin, 405, { ok: false, reason: "method" });
  if (!info) return reply(origin, 403, { ok: false, reason: "origin" });

  const raw = await req.text();
  if (raw.length > 6000) return reply(origin, 413, { ok: false, reason: "too_large" });
  let b: Record<string, unknown>;
  try {
    b = JSON.parse(raw);
  } catch {
    return reply(origin, 400, { ok: false, reason: "json" });
  }
  if (typeof b.hp === "string" && b.hp.length > 0) return reply(origin, 400, { ok: false, reason: "rejected" });
  if (RRN.test(String(b.name ?? "")) || RRN.test(String(b.phone ?? ""))) return reply(origin, 400, { ok: false, reason: "rrn_blocked" });

  const phone = phoneOf(b.phone);
  if (!phone) return reply(origin, 400, { ok: false, reason: "phone" });
  const name = str(b.name, 20);
  if (name.length < 2 || /\d{4,}/.test(name)) return reply(origin, 400, { ok: false, reason: "name" });
  if (b.consent_collect !== true || b.age14 !== true) return reply(origin, 400, { ok: false, reason: "consent" });
  const version = str(b.consent_version, 40);
  if (!version) return reply(origin, 400, { ok: false, reason: "consent_version" });
  const test = info.test;
  const marketing = b.consent_marketing === true;

  // 폭주 방지: 최근 1분 접수 30건 초과 시 잠시 후 재시도(기존 사전등록과 같은 기준)
  const since = new Date(Date.now() - 60_000).toISOString();
  const cnt = await rest(`${TBL}?select=id&last_submit_at=gt.${since}&site=neq.${encodeURIComponent(PHONE_CHANNEL_SITE)}`, {
    method: "HEAD",
    headers: { Prefer: "count=exact" },
  });
  const total = Number((cnt.headers.get("content-range") ?? "*/0").split("/")[1] ?? 0);
  if (total > 30) return reply(origin, 429, { ok: false, reason: "busy" });

  const now = new Date().toISOString();
  const ex = await rest(`${TBL}?select=${COLS}&phone=eq.${phone}&is_test=eq.${test}`);
  let row = ex.ok ? (await ex.json())?.[0] ?? null : null;
  const existing = !!row;
  const already = !!row?.fcfs_at;

  if (row) {
    const upd = await rest(`${TBL}?id=eq.${row.id}`, {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify({
        last_submit_at: now,
        fcfs_at: row.fcfs_at || now,
        fcfs_count: (row.fcfs_count ?? 0) + 1,
        consent_marketing: marketing || row.consent_marketing,
      }),
    });
    if (!upd.ok) {
      console.error("[arkone-fcfs-submit] update failed", upd.status);
      return reply(origin, 500, { ok: false, reason: "store" });
    }
    row = (await upd.json())?.[0] ?? row;
  } else {
    const ins = await rest(`${TBL}?select=${COLS}`, {
      method: "POST",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify({
        name,
        phone,
        consent_collect: true,
        consent_marketing: marketing,
        consent_version: version,
        site: info.label,
        page: FCFS_PAGE,
        utm_source: str(b.utm_source, 160) || null,
        utm_medium: str(b.utm_medium, 160) || null,
        utm_campaign: str(b.utm_campaign, 160) || null,
        utm_content: str(b.utm_content, 160) || "fcfs",
        utm_term: str(b.utm_term, 160) || null,
        referrer: str(b.referrer, 500) || null,
        first_visit_at: isoOrNull(b.first_visit_at),
        is_test: test,
        fcfs_at: now,
        fcfs_count: 1,
      }),
    });
    if (!ins.ok) {
      const t = await ins.text();
      if (ins.status === 409 || /23505|duplicate key/i.test(t)) {
        return reply(origin, 409, { ok: false, reason: "retry" });
      }
      console.error("[arkone-fcfs-submit] insert failed", ins.status);
      return reply(origin, 500, { ok: false, reason: "store" });
    }
    row = (await ins.json())?.[0];
  }
  if (!row?.id) return reply(origin, 500, { ok: false, reason: "store" });

  if (!row.assigned_staff) row.assigned_staff = await assignStaff(String(row.id));

  const text = adminText(row, info.label, test, existing && !already);
  background(Promise.all([sendAdminKakao(row, text), sendAdminEmail(row, text), sendCustomerSms(row, test)]));

  return reply(origin, 200, {
    ok: true,
    duplicate: already,
    receipt_no: row.receipt_no,
    created_at: row.fcfs_at || row.created_at,
    staff: row.assigned_staff || null,
  });
});
