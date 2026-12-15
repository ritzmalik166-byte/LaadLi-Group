"use client";

import { useState } from "react";
import Link from "next/link";
import Select from "./Select";
import { ArrowRight, Check } from "./Icons";
import { projectNames } from "@/lib/projects";
import { site } from "@/lib/site";

type Props = {
  /** Email subject shown to the Laadli team. */
  subject?: string;
  /** Options for the "interested in" dropdown. */
  options?: string[];
  optionLabel?: string;
  submitLabel?: string;
};

type Status = "idle" | "sending" | "sent" | "error";

/** Callback request form. Posts to the same FormSubmit inbox as the existing site. */
export default function ContactForm({ subject = "New inquiry from Laadli Group website", options = projectNames, optionLabel = "Interested Project", submitLabel = "Request Callback" }: Props) {
  const [choice, setChoice] = useState("");
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("_honey")) return; // spam trap
    const name = String(data.get("Name") || "").trim();
    const phone = String(data.get("Phone") || "").trim();
    const email = String(data.get("Email") || "").trim();
    const next: Record<string, string> = {};
    if (!name) next.name = "Please enter your full name.";
    if (!/^[0-9+\-\s]{10,15}$/.test(phone)) next.phone = "Please enter a valid mobile number.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Please enter a valid email address.";
    if (!agree) next.agree = "Please accept the terms to continue.";
    setErrors(next);
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: subject,
          _template: "table",
          _captcha: "false",
          Name: name,
          Phone: phone,
          Email: email,
          [optionLabel]: choice || "Not specified",
          Message: String(data.get("Message") || "").trim() || "—",
          "Terms Accepted": "Yes",
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
      setChoice("");
      setAgree(false);
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="form-success" role="status">
        <span className="form-success-icon"><Check size={22} /></span>
        <h3>Thank you. Your request has reached us.</h3>
        <p>A member of our team will call you back within 24 hours. For anything urgent, reach us on <a href={site.phone.href}>{site.phone.display}</a>.</p>
        <button type="button" className="link-arrow" onClick={() => setStatus("idle")}>Send another request <ArrowRight size={16} /></button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" />
      <div className="form-row">
        <label className="field">
          <span className="field-label">Name *</span>
          <input name="Name" type="text" autoComplete="name" placeholder="Your full name" aria-invalid={!!errors.name} />
          {errors.name && <span className="field-error" role="alert">{errors.name}</span>}
        </label>
        <label className="field">
          <span className="field-label">Mobile *</span>
          <input name="Phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Your mobile number" aria-invalid={!!errors.phone} />
          {errors.phone && <span className="field-error" role="alert">{errors.phone}</span>}
        </label>
      </div>
      <div className="form-row">
        <label className="field">
          <span className="field-label">Email *</span>
          <input name="Email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={!!errors.email} />
          {errors.email && <span className="field-error" role="alert">{errors.email}</span>}
        </label>
        <Select label={optionLabel} options={options} value={choice} onChange={setChoice} placeholder="Select" />
      </div>
      <label className="field">
        <span className="field-label">Message (optional)</span>
        <textarea name="Message" rows={4} placeholder="Tell us how we can help you…" />
      </label>
      <label className="check">
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} aria-invalid={!!errors.agree} />
        <span className="check-box" aria-hidden><Check size={13} /></span>
        <span>I agree to the <Link href="/terms-of-use/">Terms &amp; Conditions</Link> and consent to being contacted by Laadli Group.</span>
      </label>
      {errors.agree && <span className="field-error" role="alert">{errors.agree}</span>}
      {status === "error" && (
        <p className="form-alert" role="alert">
          We could not send your request just now. Please try again, or reach us directly on <a href={site.phone.href}>{site.phone.display}</a> or <a href={`mailto:${site.email.info}`}>{site.email.info}</a>.
        </p>
      )}
      <button type="submit" className="btn btn--gold" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : submitLabel} <ArrowRight size={16} />
      </button>
      <p className="form-note">We respect your privacy. Your details are never shared.</p>
    </form>
  );
}
