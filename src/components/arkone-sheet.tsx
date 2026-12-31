/* arkone-prugio.site 첫 화면의 방문고객등록 창. 접수 주소 · 보내는 항목은 기존 화면과 같다.
   아파트 = public/fcfs/fcfs.js, 오피스텔 · 상가 = register-form.tsx 1단계, 방문예약 = visit-form.tsx.
   미리보기(*.vercel.app) · 로컬에서는 실제로 보내지 않는다. 배정과 문자 발송이 이어지기 때문이다. */
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { PreregShare } from "@/components/prereg-share";
import { PRODUCTS, productOf, type ProductId } from "@/lib/arkone-data";
import { APT_COLLECT, APT_MARKETING, PREREG_COLLECT, PREREG_MARKETING, VISIT_PRIVACY } from "@/lib/arkone-consent";
import { entryFields } from "@/lib/entry-track";
import { trackPixel } from "@/lib/meta-pixel";
import { SITE_PHONE, SITE_TEL_HREF } from "@/lib/site-data";
import { loadVisitConfig, VISIT_SLOT_LABEL, type VisitOption } from "@/lib/visit-config";

const API = "https://jzmktahlrwtrtejjflrw.supabase.co/functions/v1";
const SAVE_KEY = "ah_receipt";

export type Saved = { receipt: string; product: ProductId; at: string; visit?: string };

export function loadSaved(): Saved | null {
  try {
    const v = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
    return v && typeof v.receipt === "string" && productOf(v.product) ? v : null;
  } catch { return null; }
}
export function saveReceipt(v: Saved) {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(v)); } catch { /* 저장이 막혀도 접수는 끝났다 */ }
}

const isTrial = () => /\.vercel\.app$|^localhost$|^127\.0\.0\.1$/.test(location.hostname);
const digits = (v: string) => v.replace(/\D/g, "");
const phoneFmt = (v: string) => {
  const d = digits(v).slice(0, 11);
  return d.length < 4 ? d : d.length < 8 ? `${d.slice(0, 3)}-${d.slice(3)}` : `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
};
const kst = (iso: string) => {
  const t = new Date(iso);
  return Number.isNaN(t.getTime()) ? "" : new Date(t.getTime() + 9 * 3600e3).toISOString().slice(0, 16).replaceAll("-", ".").replace("T", " ");
};
const birthOk = (v: string) => /^\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])$/.test(v);

type Reply = { ok?: boolean; reason?: string; receipt_no?: string; created_at?: string; duplicate?: boolean; staff?: string; visit_date?: string; date_label?: string };

async function send(path: string, body: Record<string, unknown>): Promise<Reply> {
  if (isTrial()) {
    await new Promise((r) => setTimeout(r, 500));
    return { ok: true, receipt_no: "시험-0001", created_at: new Date().toISOString() };
  }
  const r = await fetch(`${API}/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    credentials: "omit",
    signal: AbortSignal.timeout(20000),
  });
  const d = (await r.json().catch(() => ({}))) as Reply;
  if (d.ok !== true) throw new Error(d.reason || "fail");
  return d;
}
const failText = (e: unknown) =>
  e instanceof Error && e.message === "busy"
    ? `지금 접수가 많습니다. 잠시 후 다시 눌러 주세요. 전화 등록 ${SITE_PHONE}`
    : `접수를 확인하지 못했습니다. 입력하신 내용은 그대로 있습니다. 잠시 후 다시 누르시거나 ${SITE_PHONE}로 전화해 주세요.`;

function trialDates(): VisitOption[] {
  return Array.from({ length: 10 }, (_, i) => {
    const d = new Date(Date.now() + 9 * 3600e3 + (i + 1) * 864e5);
    const value = d.toISOString().slice(0, 10);
    return { value, label: `${value.slice(5, 7)}.${value.slice(8)}(${"일월화수목금토"[d.getUTCDay()]})` };
  });
}

function Check({ on, set, terms, children }: { on: boolean; set: (v: boolean) => void; terms?: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="ah-ck">
        <label><input type="checkbox" checked={on} onChange={(e) => set(e.target.checked)} /><span>{children}</span></label>
        {terms ? <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "닫기" : "보기"}</button> : null}
      </div>
      {terms && open ? <div className="ah-terms" tabIndex={0}>{terms}</div> : null}
    </>
  );
}

function Field({ id, label, err, children }: { id: string; label: string; err?: string; children: ReactNode }) {
  return (
    <div className={err ? "ah-f is-err" : "ah-f"}>
      <label htmlFor={id}>{label}</label>
      {children}
      {err ? <p id={`${id}-e`} role="alert">{err}</p> : null}
    </div>
  );
}

type Person = { name: string; phone: string };
type Done = Saved & { duplicate: boolean; staff: string };

/** 등록을 마친 뒤 날짜만 고른다. 성명과 번호는 방금 적은 값을 그대로 쓴다. */
function VisitStep({ person, done, onSaved }: { person: Person; done: Done; onSaved: (v: Saved) => void }) {
  const [dates, setDates] = useState<VisitOption[] | null | undefined>(undefined);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("ANY");
  const [agree, setAgree] = useState(false);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState("");

  useEffect(() => {
    let live = true;
    loadVisitConfig().then((c) => { if (live) setDates(c?.dates ?? (isTrial() ? trialDates() : null)); });
    return () => { live = false; };
  }, []);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (!date) return setMsg("오실 날짜를 골라 주세요.");
    if (!agree) return setMsg("방문예약 개인정보 수집·이용에 동의해 주세요.");
    setBusy(true);
    setMsg("");
    try {
      const { utm_source, utm_medium, utm_campaign } = entryFields();
      const d = await send("arkone-visit-submit", {
        name: person.name, phone: person.phone, visit_date: date, visit_slot: slot, interest: productOf(done.product)!.interest,
        consent_privacy: true, consent_version: "visit-2026-10-22-v1", page: "/visit", utm_source, utm_medium, utm_campaign, hp: "",
      });
      if (!d.duplicate && !isTrial()) trackPixel("Lead", { content_name: "visit" });
      const day = d.visit_date || date;
      const label = `${d.date_label || dates?.find((x) => x.value === day)?.label || day} ${VISIT_SLOT_LABEL[slot]}`;
      setOk(label);
      onSaved({ receipt: done.receipt, product: done.product, at: done.at, visit: label });
    } catch (x) {
      setMsg(failText(x));
    } finally {
      setBusy(false);
    }
  }

  if (ok) {
    return (
      <div className="ah-v is-ok" role="status">
        <h3>방문예약 신청이 접수되었습니다</h3>
        <p className="ah-v__when">{ok}</p>
        <p>담당자가 확인한 뒤 전화로 방문 시간을 안내해 드립니다.</p>
      </div>
    );
  }
  if (dates === null) {
    return (
      <div className="ah-v">
        <h3>방문 날짜는 전화로 정해 주세요</h3>
        <a className="ah-btn" href={SITE_TEL_HREF}>전화 예약 {SITE_PHONE}</a>
      </div>
    );
  }
  return (
    <form className="ah-v" onSubmit={submit} noValidate>
      <h3>이제 방문 날짜만 고르시면 됩니다</h3>
      <p>성명과 번호는 다시 적지 않으셔도 됩니다. 모델하우스는 방문예약 후 오실 수 있습니다.</p>
      <div className="ah-days" role="radiogroup" aria-label="방문 희망일">
        {(dates ?? []).map((d) => (
          <label key={d.value}><input type="radio" name="ah-day" checked={date === d.value} onChange={() => setDate(d.value)} /><span>{d.label}</span></label>
        ))}
        {dates === undefined ? <p>날짜를 불러오고 있습니다.</p> : null}
      </div>
      <div className="ah-seg" role="radiogroup" aria-label="방문 희망 시간대">
        {["AM", "PM", "ANY"].map((v) => (
          <label key={v}><input type="radio" name="ah-slot" checked={slot === v} onChange={() => setSlot(v)} /><span>{VISIT_SLOT_LABEL[v]}</span></label>
        ))}
      </div>
      <Check on={agree} set={setAgree} terms={VISIT_PRIVACY}>[필수] 방문예약 개인정보 수집·이용 동의</Check>
      {msg ? <p className="ah-warn" role="alert">{msg}</p> : null}
      <button className="ah-btn" type="submit" disabled={busy}>{busy ? "접수하고 있습니다" : "방문예약 신청"}</button>
    </form>
  );
}

export function ArkoneSheet({ product, onProduct, onClose, onSaved }: {
  product: ProductId;
  onProduct: (p: ProductId) => void;
  onClose: () => void;
  onSaved: (v: Saved) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [birth, setBirth] = useState("");
  const [age, setAge] = useState(false);
  const [collect, setCollect] = useState(false);
  const [byTel, setByTel] = useState(false);
  const [bySms, setBySms] = useState(false);
  const [err, setErr] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<Done | null>(null);
  const [trial, setTrial] = useState(false);
  const isApt = product === "apt";

  useEffect(() => {
    setTrial(isTrial());
    const before = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    root.classList.add("ah-lock");
    box.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !box.current) return;
      const f = [...box.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled]),input:not([tabindex='-1'])")];
      const edge = e.shiftKey ? f[0] : f[f.length - 1];
      if (document.activeElement === edge || document.activeElement === box.current && e.shiftKey) {
        e.preventDefault();
        (e.shiftKey ? f[f.length - 1] : f[0])?.focus();
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      root.classList.remove("ah-lock");
      document.removeEventListener("keydown", key);
      before?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  const marketing = byTel || bySms;
  const setAll = (v: boolean) => { setAge(v); setCollect(v); setByTel(v); setBySms(v); };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const n = name.trim();
    const d = digits(phone);
    const bad: Record<string, string> = {};
    if (n.length < 2 || n.length > 20 || /\d{4,}/.test(n)) bad.name = "성명을 2~20자로 적어 주세요.";
    if (!/^010\d{8}$/.test(d)) bad.phone = "010으로 시작하는 11자리를 적어 주세요.";
    if (!isApt && !birthOk(birth)) bad.birth = "생년월일 6자리를 적어 주세요. 예) 800101";
    if (!age || !collect) bad.agree = "[필수] 두 항목에 동의해 주세요.";
    setErr(bad);
    setMsg("");
    const first = Object.keys(bad)[0];
    if (first) {
      document.getElementById(`ah-${first}`)?.focus();
      return;
    }
    setBusy(true);
    const hp = String(new FormData(e.currentTarget).get("hp") ?? "");
    const common = { site: location.hostname, ...entryFields(), name: n, phone: phoneFmt(d), consent_collect: true, consent_marketing: marketing, hp };
    try {
      const r = isApt
        ? await send("arkone-fcfs-submit", { ...common, age14: true, consent_version: "2026-12-04-fcfs-v1", page: "/fcfs?product=apt&src=fcfs" })
        : await send("arkone-prereg-submit", { ...common, step: 1, birth6: birth, consent_version: "2026-09-26-v2+r13", page: `/register?product=${product}` });
      if (!r.duplicate && !isTrial()) trackPixel("Lead", { content_name: isApt ? "fcfs" : "prereg", content_category: product });
      const v: Saved = { receipt: r.receipt_no || "", product, at: kst(r.created_at || "") };
      setDone({ ...v, duplicate: Boolean(r.duplicate), staff: r.staff || "" });
      onSaved(v);
      box.current?.scrollTo(0, 0);
      box.current?.focus({ preventScroll: true });
    } catch (x) {
      setMsg(failText(x));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="ah-dim" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="ah-sheet" ref={box} role="dialog" aria-modal="true" aria-labelledby="ah-sheet-t" tabIndex={-1}>
        <header>
          <h2 id="ah-sheet-t">방문고객등록</h2>
          <button type="button" aria-label="닫기" onClick={onClose}>×</button>
        </header>
        {trial ? <p className="ah-trial">화면 시험용 · 적으신 내용은 전송되지 않습니다</p> : null}
        {done ? (
          <div className="ah-done">
            <h3>{done.duplicate ? "이미 등록된 번호입니다" : "방문고객등록이 완료되었습니다"}</h3>
            <dl>
              <div><dt>등록 상품</dt><dd>{productOf(done.product)!.tab}</dd></div>
              <div><dt>접수번호</dt><dd>{done.receipt}</dd></div>
              {done.at ? <div><dt>접수시각</dt><dd>{done.at}</dd></div> : null}
              {done.staff ? <div><dt>담당자</dt><dd>{done.staff}</dd></div> : null}
            </dl>
            <VisitStep person={{ name: name.trim(), phone: phoneFmt(phone) }} done={done} onSaved={onSaved} />
            <PreregShare receipt={done.receipt} at={done.at} />
            <p className="ah-fine">방문고객등록 확인은 대표번호 <a href={SITE_TEL_HREF}>{SITE_PHONE}</a>로 문의해 주세요. 방문고객등록과 방문예약은 계약이 아니며 계약 순서를 정하지 않습니다.</p>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="ah-seg" role="radiogroup" aria-label="등록 상품">
              {PRODUCTS.map((p) => (
                <label key={p.id}><input type="radio" name="ah-prod" checked={product === p.id} onChange={() => onProduct(p.id)} /><span>{p.tab}</span></label>
              ))}
            </div>
            <Field id="ah-name" label="성명" err={err.name}>
              <input id="ah-name" value={name} maxLength={20} autoComplete="name" placeholder="이름을 적어 주세요" aria-invalid={!!err.name} onChange={(e) => setName(e.target.value)} />
            </Field>
            <Field id="ah-phone" label="휴대전화" err={err.phone}>
              <input id="ah-phone" type="tel" inputMode="numeric" autoComplete="tel" value={phone} placeholder="010-0000-0000" aria-invalid={!!err.phone} onChange={(e) => setPhone(phoneFmt(e.target.value))} />
            </Field>
            {isApt ? null : (
              <Field id="ah-birth" label="생년월일 6자리" err={err.birth}>
                <input id="ah-birth" inputMode="numeric" autoComplete="off" value={birth} placeholder="예) 800101" aria-invalid={!!err.birth}
                  onChange={(e) => { const d = digits(e.target.value); setBirth(d.length > 7 ? "" : d.slice(0, 6)); }} />
              </Field>
            )}
            <div className={err.agree ? "ah-agree is-err" : "ah-agree"}>
              <div className="ah-ck ah-ck--all"><label><input id="ah-agree" type="checkbox" checked={age && collect && byTel && bySms} onChange={(e) => setAll(e.target.checked)} /><span>모두 확인하였으며 동의합니다</span></label></div>
              <Check on={age} set={setAge}>[필수] 만 14세 이상입니다</Check>
              <Check key={`c${isApt}`} on={collect} set={setCollect} terms={isApt ? APT_COLLECT : PREREG_COLLECT}>[필수] 개인정보 수집·이용 동의</Check>
              <Check key={`m${isApt}`} on={marketing} set={(v) => { setByTel(v); setBySms(v); }} terms={isApt ? APT_MARKETING : PREREG_MARKETING}>[선택] 광고성 정보 수신 동의</Check>
              {isApt ? null : (
                <div className="ah-by">
                  <label><input type="checkbox" checked={byTel} onChange={(e) => setByTel(e.target.checked)} /><span>전화</span></label>
                  <label><input type="checkbox" checked={bySms} onChange={(e) => setBySms(e.target.checked)} /><span>SMS · 카카오톡</span></label>
                </div>
              )}
            </div>
            {err.agree || msg ? <p className="ah-warn" role="alert">{err.agree || msg}</p> : null}
            <label className="ah-hp" aria-hidden="true">회사<input name="hp" tabIndex={-1} autoComplete="off" /></label>
            <button className="ah-btn" type="submit" disabled={busy}>{busy ? "등록하고 있습니다" : `${productOf(product)!.tab} 방문고객등록`}</button>
            <p className="ah-fine">선택 항목에 동의하지 않으셔도 등록됩니다. 방문고객등록 확인은 대표번호 <a href={SITE_TEL_HREF}>{SITE_PHONE}</a>로 문의해 주세요.</p>
          </form>
        )}
      </div>
    </div>
  );
}
