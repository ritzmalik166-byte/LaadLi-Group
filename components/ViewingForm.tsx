"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Picture from "./Picture";
import { ArrowLeft, ArrowRight, Check } from "./Icons";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

// Preferred time slots 10:00–19:00 (office hours), 30-minute steps — as on laadligroup.com/contact.html
const SLOTS = Array.from({ length: 19 }, (_, i) => {
  const m = 600 + i * 30, h = Math.floor(m / 60), mm = m % 60;
  return `${((h + 11) % 12) + 1}:${mm ? "30" : "00"} ${h < 12 ? "AM" : "PM"}`;
});
const TITLES = ["Mr", "Mrs", "Ms"];

/** The next 14 office days (Mon–Sat). */
function days() {
  const out: Date[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (out.length < 14) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) out.push(new Date(d));
  }
  return out;
}

/*
  "Schedule a Private Viewing" as three short steps: choose a project,
  pick a day and time, then leave your details. Posts to the same inbox
  as the rest of the site.
*/
export default function ViewingForm() {
  const options = useMemo(() => [
    ...projects.map((p) => ({ name: p.status ? `${p.name} (${p.status})` : p.name, image: p.image, where: p.location.split(",")[0], soon: !!p.status })),
    { name: "Not sure yet", image: null, where: "Our team will suggest the right fit", soon: false },
  ], []);
  const [dates, setDates] = useState<Date[]>([]);

  const [step, setStep] = useState(0);
  const [project, setProject] = useState("");
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState("");
  const [title, setTitle] = useState("Mr");
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");

  const fmt = (d: Date) => d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
  const steps = ["Project", "Date & Time", "Your Details"];

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("_honey")) return;
    const g = (k: string) => String(data.get(k) || "").trim();
    const next: Record<string, string> = {};
    if (!g("Name")) next.name = "Please enter your full name.";
    if (!/^\+?[\d -]+$/.test(g("Phone")) || !/^\d{10,15}$/.test(g("Phone").replace(/\D/g, ""))) next.phone = "Please enter a valid mobile number.";
    if (!/^\S+@\S+\.\S+$/.test(g("Email"))) next.email = "Please enter a valid email address.";
    if (!agree) next.agree = "Please accept the terms to continue.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: "Private viewing request — Laadli Group website",
          _template: "table",
          _captcha: "false",
          Title: title,
          Name: g("Name"),
          Mobile: g("Phone"),
          Email: g("Email"),
          "Interested Project": project || "Not specified",
          "Preferred Date": date ? fmt(date) : "Not specified",
          "Preferred Time (IST)": time || "Not specified",
          Message: g("Message") || "—",
          "Terms Accepted": "Yes",
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="vf vf-done" role="status">
        <span className="form-success-icon"><Check size={24} /></span>
        <h3>Thank you. We’ve received your viewing request.</h3>
        <p>{project || "Your visit"}{date ? ` · ${fmt(date)}` : ""}{time ? ` · ${time}` : ""}</p>
        <p>A Relationship Manager will call you within 24 hours to confirm. For anything urgent, call <a href={site.phone.href}>{site.phone.display}</a>.</p>
        <button type="button" className="btn btn--outline" onClick={() => { setStatus("idle"); setStep(0); setProject(""); setDate(null); setTime(""); setAgree(false); }}>Book another visit</button>
      </div>
    );
  }

  return (
    <form className="vf" onSubmit={submit} noValidate>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" />
      <ol className="vf-steps">
        {steps.map((s, i) => (
          <li key={s} className={i === step ? "is-on" : i < step ? "is-done" : ""}>
            <button type="button" onClick={() => i < step && setStep(i)} disabled={i > step}>
              <span>{i < step ? <Check size={13} /> : i + 1}</span>{s}
            </button>
          </li>
        ))}
      </ol>
      <div className="vf-bar"><span style={{ transform: `scaleX(${(step + 1) / 3})` }} /></div>

      {/* Step 1: project */}
      <fieldset className="vf-pane" hidden={step !== 0}>
        <legend>Which project would you like to see?</legend>
        <div className="vf-projects">
          {options.map((o) => (
            <button type="button" key={o.name} className={`vf-proj${project === o.name ? " is-on" : ""}`} aria-pressed={project === o.name}
              onClick={() => { setProject(o.name); setDates(days()); setStep(1); }}>
              <span className="vf-proj-pic">{o.image ? <Picture name={o.image} alt="" sizes="160px" /> : <span>?</span>}</span>
              <span className="vf-proj-text"><b>{o.name.replace(/ \(.*\)/, "")}</b><small>{o.where}</small>{o.soon && <em>Coming Soon</em>}</span>
              <span className="vf-tick"><Check size={14} /></span>
            </button>
          ))}
        </div>
      </fieldset>

      {/* Step 2: date & time */}
      <fieldset className="vf-pane" hidden={step !== 1}>
        <legend>When suits you? <small>Mon – Sat, 10 AM – 7 PM</small></legend>
        <div className="vf-dates" role="group" aria-label="Preferred date">
          {dates.map((d) => {
            const on = date?.getTime() === d.getTime();
            return (
              <button type="button" key={d.getTime()} className={on ? "is-on" : ""} aria-pressed={on} onClick={() => setDate(d)}>
                <small>{d.toLocaleDateString("en-IN", { weekday: "short" })}</small>
                <b>{d.getDate()}</b>
                <small>{d.toLocaleDateString("en-IN", { month: "short" })}</small>
              </button>
            );
          })}
        </div>
        <div className="vf-times" role="group" aria-label="Preferred time (IST)">
          {SLOTS.map((t) => (<button type="button" key={t} className={time === t ? "is-on" : ""} aria-pressed={time === t} onClick={() => setTime(t)}>{t}</button>))}
        </div>
        <div className="vf-nav">
          <button type="button" className="btn btn--outline btn--small" onClick={() => setStep(0)}><ArrowLeft size={15} /> Back</button>
          <button type="button" className="btn btn--ink" onClick={() => setStep(2)}>{date && time ? "Continue" : "Skip — call me to fix a time"} <ArrowRight size={16} /></button>
        </div>
      </fieldset>

      {/* Step 3: details */}
      <fieldset className="vf-pane" hidden={step !== 2}>
        <legend>Your details</legend>
        <p className="vf-summary">{project || "Any project"}{date ? ` · ${fmt(date)}` : ""}{time ? ` · ${time}` : ""}</p>
        <div className="vf-titles" role="group" aria-label="Title">
          {TITLES.map((t) => (<button type="button" key={t} aria-pressed={title === t} onClick={() => setTitle(t)}>{t}</button>))}
        </div>
        <div className="form-row">
          <label className="field"><span className="field-label">Name *</span><input name="Name" autoComplete="name" placeholder="Your full name" aria-invalid={!!errors.name} />{errors.name && <span className="field-error" role="alert">{errors.name}</span>}</label>
          <label className="field"><span className="field-label">Mobile *</span><input name="Phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Your mobile number" aria-invalid={!!errors.phone} />{errors.phone && <span className="field-error" role="alert">{errors.phone}</span>}</label>
        </div>
        <label className="field"><span className="field-label">Email *</span><input name="Email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={!!errors.email} />{errors.email && <span className="field-error" role="alert">{errors.email}</span>}</label>
        <label className="field"><span className="field-label">Message (Optional)</span><textarea name="Message" rows={3} placeholder="Anything we should know before your visit?" /></label>
        <label className="check">
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} aria-invalid={!!errors.agree} />
          <span className="check-box" aria-hidden><Check size={13} /></span>
          <span>I&rsquo;ve read and agree to the <Link href="/privacy-policy/">Privacy Policy</Link> and <Link href="/terms-of-use/">Terms &amp; Conditions</Link>, and consent to being contacted by Laadli Group.</span>
        </label>
        {errors.agree && <span className="field-error" role="alert">{errors.agree}</span>}
        {status === "error" && (
          <p className="form-alert" role="alert">We could not send your request just now. Please try again, or call <a href={site.phone.href}>{site.phone.display}</a>.</p>
        )}
        <div className="vf-nav">
          <button type="button" className="btn btn--outline btn--small" onClick={() => setStep(1)}><ArrowLeft size={15} /> Back</button>
          <button type="submit" className="btn btn--gold" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Submit"} <ArrowRight size={16} /></button>
        </div>
        <p className="form-note">We respect your privacy. Your details are never shared.</p>
      </fieldset>
    </form>
  );
}

/** Office switcher: a tab per office and the map below it. */
export function OfficeMap({ offices }: { offices: { title: string; lines: readonly string[]; map: string; embed: string }[] }) {
  const [i, setI] = useState(0);
  const o = offices[i];
  return (
    <div className="om">
      <div className="om-side">
        <div className="om-tabs" role="tablist">
          {offices.map((x, n) => (
            <button key={x.title} type="button" role="tab" aria-selected={n === i} onClick={() => setI(n)}>
              <small>{n === 0 ? "Vrindavan" : "Noida"}</small>{x.title}
            </button>
          ))}
        </div>
        <address key={o.title}>{o.lines.join(" ")}</address>
        <a href={o.map} target="_blank" rel="noopener noreferrer" className="btn btn--gold">Open in Maps <ArrowRight size={16} /></a>
      </div>
      <div className="om-map">
        <iframe key={o.embed} src={o.embed} title={`${o.title} location map`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
    </div>
  );
}
