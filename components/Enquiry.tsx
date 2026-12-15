"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import Dialog from "./Dialog";
import Select from "./Select";
import { WhatsApp } from "./Icons";
import { projectNames } from "@/lib/projects";
import { site } from "@/lib/site";

const EVENT = "laadli:enquire";
const options = [...projectNames, "General enquiry"];

/** Any button that opens the sales enquiry dialog. */
export function EnquireButton({ project, className = "btn btn--gold", children }: { project?: string; className?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new CustomEvent(EVENT, { detail: { project } }))}>
      {children}
    </button>
  );
}

/** Sales enquiry dialog. As on the existing site, it hands the enquiry to WhatsApp. */
export default function EnquiryDialog() {
  const [open, setOpen] = useState(false);
  const [project, setProject] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      setProject((e as CustomEvent).detail?.project || "");
      setErrors({});
      setOpen(true);
    };
    window.addEventListener(EVENT, onOpen);
    return () => window.removeEventListener(EVENT, onOpen);
  }, []);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim();
    const next: Record<string, string> = {};
    if (!name) next.name = "Please enter your name.";
    if (!/^[0-9+\-\s]{10,15}$/.test(phone)) next.phone = "Please enter a valid phone number.";
    if (email && !/^\S+@\S+\.\S+$/.test(email)) next.email = "Please check the email address.";
    setErrors(next);
    if (Object.keys(next).length) return;
    const about = project && project !== "General enquiry" ? project : "Laadli Group";
    let msg = `Hi, I'm ${name} (${phone}`;
    if (email) msg += `, ${email}`;
    msg += `). I'm interested in ${about}. Please share more details.`;
    window.open(`${site.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    setOpen(false);
  };

  return (
    <Dialog open={open} onClose={close} labelledBy="enquiry-title">
      <p className="eyebrow">Enquire Now</p>
      <h2 className="dialog-title" id="enquiry-title">{project && project !== "General enquiry" ? project : "Begin your journey"}</h2>
      <p className="dialog-text">Share your details and we will open WhatsApp with your message ready to send to our sales team.</p>
      <form className="form" onSubmit={onSubmit} noValidate>
        <label className="field">
          <span className="field-label">Your Name *</span>
          <input name="name" type="text" autoComplete="name" aria-invalid={!!errors.name} />
          {errors.name && <span className="field-error" role="alert">{errors.name}</span>}
        </label>
        <label className="field">
          <span className="field-label">Phone Number *</span>
          <input name="phone" type="tel" autoComplete="tel" inputMode="tel" aria-invalid={!!errors.phone} />
          {errors.phone && <span className="field-error" role="alert">{errors.phone}</span>}
        </label>
        <label className="field">
          <span className="field-label">Email (optional)</span>
          <input name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} />
          {errors.email && <span className="field-error" role="alert">{errors.email}</span>}
        </label>
        <Select label="Interested Project" options={options} value={project} onChange={setProject} placeholder="Select project" />
        <button type="submit" className="btn btn--gold btn--block"><WhatsApp size={18} /> Send via WhatsApp</button>
        <p className="form-note">We&rsquo;ll never share your details with anyone else. Prefer to talk? Call <a href={site.phone.href}>{site.phone.display}</a>.</p>
      </form>
    </Dialog>
  );
}
