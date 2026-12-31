import { useEffect, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { SITE_PHONE, SITE_TEL_HREF } from "@/lib/site-data";
import { loadVisitConfig, VISIT_SLOT_LABEL, type VisitOption } from "@/lib/visit-config";
import { tx } from "@/lib/seo-host";
import { trackPixel } from "@/lib/meta-pixel";
const ENDPOINT = "https://jzmktahlrwtrtejjflrw.supabase.co/functions/v1/arkone-visit-submit";
const CONSENT_VERSION = "visit-2026-10-22-v1";
const INTERESTS = ["오피스텔", "아파트", "상가"] as const;

function hyphen(raw: string) {
  const digits = raw.replace(/\D/g, "").slice(0, 11);
  if (digits.length < 4) return digits;
  if (digits.length < 8) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

function stored(key: string) {
  try { return sessionStorage.getItem(key) || ""; } catch { return ""; }
}

type Done = { receipt: string; dateLabel: string; slotLabel: string; duplicate: boolean };

export function VisitForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [visitSlot, setVisitSlot] = useState("ANY");
  const [interest, setInterest] = useState("");
  const [consent, setConsent] = useState(false);
  const [open, setOpen] = useState(false);
  const [dates, setDates] = useState<VisitOption[] | null>(null);
  const [cfg, setCfg] = useState<"loading" | "ok" | "off">("loading");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [alert, setAlert] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<Done | null>(null);

  useEffect(() => {
    let live = true;
    try {
      const params = new URLSearchParams(location.search);
      ["utm_source", "utm_medium", "utm_campaign"].forEach((key) => {
        const value = params.get(key);
        if (value && !sessionStorage.getItem(key)) sessionStorage.setItem(key, value);
      });
    } catch { /* ignore */ }
    loadVisitConfig().then((c) => {
      if (!live) return;
      setDates(c ? c.dates : null);
      setCfg(c ? "ok" : "off");
    });
    return () => { live = false; };
  }, []);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const digits = phone.replace(/\D/g, "");
    const next: Record<string, string> = {};
    if (name.trim().length < 2 || name.trim().length > 20) next.name = "2~20자로 입력해 주세요.";
    if (!(digits.startsWith("010") && digits.length === 11)) next.phone = "010으로 시작하는 11자리를 입력해 주세요.";
    if (cfg === "ok" && !visitDate) next.date = "방문 희망일을 선택해 주세요.";
    if (!consent) next.consent = "개인정보 수집·이용에 동의해 주세요.";
    setErrors(next);
    if (Object.keys(next).length) {
      setAlert("입력 내용을 확인해 주세요.");
      return;
    }
    setBusy(true);
    setAlert("");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: hyphen(digits),
          visit_date: cfg === "ok" ? visitDate : "",
          visit_slot: cfg === "ok" ? visitSlot : "ANY",
          interest,
          consent_privacy: true,
          consent_version: CONSENT_VERSION,
          page: location.pathname,
          utm_source: stored("utm_source"),
          utm_medium: stored("utm_medium"),
          utm_campaign: stored("utm_campaign"),
          hp: "",
        }),
        signal: AbortSignal.timeout(20000),
      });
      const data = await response.json().catch(() => ({}));
      if (!data || data.ok !== true) {
        setAlert(`접수를 확인하지 못했습니다. 입력 내용은 유지됩니다. 잠시 후 다시 시도하시거나 ${SITE_PHONE}로 문의해 주세요.`);
        return;
      }
      // 메타 픽셀: 접수가 확인된 신규 방문예약만 Lead(개인정보는 보내지 않음).
      if (!data.duplicate) trackPixel("Lead", { content_name: "visit" });
      setDone({
        receipt: data.receipt_no || "",
        dateLabel: data.visit_date ? (data.date_label || dates?.find((d) => d.value === data.visit_date)?.label || data.visit_date) : "",
        slotLabel: data.visit_date ? (data.slot_label || VISIT_SLOT_LABEL[data.visit_slot] || "") : "",
        duplicate: Boolean(data.duplicate),
      });
    } catch {
      setAlert(`접수를 확인하지 못했습니다. 입력 내용은 유지됩니다. 잠시 후 다시 시도하시거나 ${SITE_PHONE}로 문의해 주세요.`);
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    const when = [done.dateLabel, done.slotLabel].filter(Boolean).join(" ");
    return (
      <div className="reg reg__done" tabIndex={-1}>
        <p>청라 아크원 푸르지오</p>
        <h3>방문예약 신청이 접수되었습니다.</h3>
        <p>{when ? `${when} · ` : ""}담당자가 확인 후 전화로 방문 시간을 안내해 드립니다.</p>
        {done.receipt ? <p>{done.duplicate ? "이미 접수된 신청입니다. 접수번호" : "접수번호"} <b>{done.receipt}</b></p> : null}
        <p><Link className="reg__submit" to="/register">방문고객등록 하기</Link></p>
        <p>※ 방문예약은 청약 신청이 아니며, 청약 자격·순위와 관계없습니다.</p>
      </div>
    );
  }

  return (
    <div className="reg visit-form">
      <p className="reg__lead"><b>{tx("청라 아크원 푸르지오", "Cheongna Ark-One Prugio")}</b> {tx("모델하우스 방문예약", "model house visit")}</p>
      <p className="visit-form__desc">{tx("방문 희망 날짜를 남겨 주시면, 담당자가 확인 후 방문 시간을 전화로 안내해 드립니다.", "Leave a preferred date. Staff will call to confirm the visit time.")}</p>
      <p className="visit-form__loc">모델하우스 위치 · 오시는길 약도 참고 · 별도 공지 시까지 운영</p>
      <form onSubmit={onSubmit} noValidate>
        {alert ? <p className="reg__error" role="alert">{alert}</p> : null}
        <div className={`reg__field${errors.name ? " is-err" : ""}`}>
          <label htmlFor="v-name">{tx("이름 *", "Name *")}</label>
          <input id="v-name" name="name" type="text" placeholder={tx("이름을 입력해 주세요", "Your name")} value={name} maxLength={20} autoComplete="name" onChange={(e) => setName(e.target.value)} />
          <p className="reg__msg">{errors.name}</p>
        </div>
        <div className={`reg__field${errors.phone ? " is-err" : ""}`}>
          <label htmlFor="v-phone">{tx("휴대폰번호 *", "Mobile *")}</label>
          <input id="v-phone" name="phone" type="tel" inputMode="numeric" autoComplete="tel" placeholder="010-0000-0000" value={phone} onChange={(e) => setPhone(hyphen(e.target.value))} />
          <p className="reg__msg">{errors.phone}</p>
        </div>
        {cfg === "off" ? (
          <div className="visit-block">
            <p className="visit-block__note">방문 일정은 담당자가 전화로 확인합니다.</p>
            <p><a className="reg__skip" href={SITE_TEL_HREF}>{`전화 예약 ${SITE_PHONE}`}</a></p>
          </div>
        ) : (
          <>
            <div className={`reg__field${errors.date ? " is-err" : ""}`}>
              <label htmlFor="v-date">{tx("방문 희망일 *", "Preferred date *")}</label>
              <select id="v-date" name="visit_date" value={visitDate} disabled={cfg !== "ok"} onChange={(e) => setVisitDate(e.target.value)}>
                <option value="">{cfg === "loading" ? "날짜 불러오는 중" : "날짜 선택"}</option>
                {(dates ?? []).map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
              </select>
              <p className="reg__msg">{errors.date}</p>
            </div>
            <fieldset className="visit-block__slots">
              <legend>방문 희망 시간대</legend>
              <div className="prereg-chips">{(["AM", "PM", "ANY"] as const).map((value) => <label key={value}><input type="radio" name="visit_slot" value={value} checked={visitSlot === value} onChange={() => setVisitSlot(value)} /><span>{VISIT_SLOT_LABEL[value]}</span></label>)}</div>
            </fieldset>
          </>
        )}
        <fieldset className="visit-block__slots">
          <legend>관심 상품 (선택)</legend>
          <div className="prereg-chips">{INTERESTS.map((item) => <label key={item}><input type="radio" name="interest" value={item} checked={interest === item} onClick={() => { if (interest === item) setInterest(""); }} onChange={() => setInterest(item)} /><span>{item}</span></label>)}</div>
        </fieldset>
        <div className="prereg-hidden-hp" aria-hidden="true"><label>회사<input name="hp" tabIndex={-1} autoComplete="off" /></label></div>
        <div className={`reg__agree${errors.consent ? " is-err" : ""}`}>
          <input id="v-consent" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          <label htmlFor="v-consent">{tx("[필수] 개인정보 수집·이용 동의", "[Required] Consent to collect and use personal data")}</label>
          <button type="button" onClick={() => setOpen(!open)}>보기</button>
        </div>
        {open ? <div className="reg__consent"><p><b>개인정보 수집·이용 안내</b></p><p>청라 아크원 푸르지오 분양 상담팀은 견본주택 방문예약 접수 및 안내를 위하여 다음과 같이 개인정보를 수집·이용합니다.</p><p>1. 개인정보 수집·이용 주체 : 청라 아크원 푸르지오 분양 상담팀(문의 {SITE_PHONE})</p><p>2. 개인정보 수집·이용 항목 : 이름, 휴대폰번호, 방문 희망일·시간대, 관심 상품 / (자동 수집) 서비스 이용 기록, 접속 로그, 쿠키, 접속 IP 정보, 불량이용 기록, 기기정보</p><p>3. 개인정보 수집·이용 목적 : 견본주택 방문 일정 안내, 청라 아크원 푸르지오 분양정보 제공 및 마케팅 활용(마케팅 활용은 광고성 정보 수신에 동의한 경우에 한함)</p><p>4. 개인정보 보유·이용 기간 : 이벤트 종료 시 지체 없이 파기하며, 최장 수집일로부터 1년까지 보유합니다. 동의 철회 또는 이용 목적 달성 시에도 지체 없이 파기합니다.</p><p>5. 개인정보 처리 위탁 및 보관 : 접수 데이터는 Supabase, Inc. 클라우드 데이터베이스(일본 도쿄 리전)에 보관합니다. 자세한 사항은 개인정보처리방침에서 확인하실 수 있습니다.</p><p>6. 동의 거부 권리 : 고객님께서는 개인정보 수집·이용 동의를 거부하실 수 있으며, 거부하실 경우 방문예약 신청이 제한됩니다. 전화 예약({SITE_PHONE})은 동의 없이 이용하실 수 있습니다.</p></div> : null}
        {errors.consent ? <p className="reg__msg">{errors.consent}</p> : null}
        <button className="reg__submit" type="submit" disabled={busy}>{busy ? tx("접수 중…", "Sending…") : tx("방문예약 신청", "Request a visit")}</button>
      </form>
      <p className="visit-block__note">※ 방문 시간은 담당자가 전화로 확정 안내합니다.</p>
      <p className="visit-block__note">※ 방문예약은 청약 신청이 아니며, 청약 자격·순위와 관계없습니다.</p>
      <p className="visit-block__note">※ 방문예약은 오실 날짜를 정하는 단계입니다. 연락처만 먼저 남기시려면 <Link to="/register">방문고객등록</Link>을 이용해 주세요.</p>
    </div>
  );
}
