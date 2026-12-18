"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import Dialog from "./Dialog";
import Select from "./Select";

import { ArrowRight, Check, Search } from "./Icons";
import { experienceOptions, jobs } from "@/lib/content";
import { site } from "@/lib/site";

const ALL_DEPTS = "All Departments";
const ALL_LOCS = "All Locations";
const uniq = (list: string[]) => Array.from(new Set(list)).sort();

/*
  Openings list with search + filters, and the application dialog.
  As on the existing site there is no upload backend: submitting opens the
  applicant's email app addressed to HR with the details filled in, and the
  applicant attaches the resume there.
*/
export default function Careers() {
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState(ALL_DEPTS);
  const [loc, setLoc] = useState(ALL_LOCS);
  const [openJob, setOpenJob] = useState<string | null>(null);

  const [applying, setApplying] = useState(false);
  const [position, setPosition] = useState("");
  const [experience, setExperience] = useState("");
  const [consent, setConsent] = useState(false);
  const [fileName, setFileName] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((j) =>
      (dept === ALL_DEPTS || j.dept === dept) &&
      (loc === ALL_LOCS || j.location.includes(loc)) &&
      (!q || `${j.title} ${j.dept} ${j.location.join(" ")} ${j.summary}`.toLowerCase().includes(q)));
  }, [query, dept, loc]);

  const apply = (role: string) => {
    setPosition(role); setExperience(""); setConsent(false); setFileName(""); setErrors({}); setSent(false); setApplying(true);
  };
  const close = useCallback(() => setApplying(false), []);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const g = (k: string) => String(data.get(k) || "").trim();
    const next: Record<string, string> = {};
    if (!g("name")) next.name = "Please enter your full name.";
    if (!/^[0-9+\-\s]{10,15}$/.test(g("phone"))) next.phone = "Please enter a valid mobile number.";
    if (!/^\S+@\S+\.\S+$/.test(g("email"))) next.email = "Please enter a valid email address.";
    if (!position) next.position = "Please select a position.";
    if (!experience) next.experience = "Please select your experience.";
    if (!g("city")) next.city = "Please enter your current location.";
    if (!fileName) next.resume = "Please choose your resume (PDF or DOC, max 5 MB).";
    if (!consent) next.consent = "Please accept the consent to continue.";
    setErrors(next);
    if (Object.keys(next).length) return;
    const body = `Position Applied For: ${position}\nFull Name: ${g("name")}\nMobile Number: ${g("phone")}\nEmail ID: ${g("email")}\nExperience in Real Estate: ${experience}\nCurrent Location: ${g("city")}\n\n(Resume attached)`;
    window.location.href = `mailto:${site.email.hr}?subject=${encodeURIComponent(`Application: ${position} — ${g("name")}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f && f.size > 5 * 1024 * 1024) {
      e.target.value = "";
      setFileName("");
      setErrors((x) => ({ ...x, resume: "Please upload a file smaller than 5 MB." }));
      return;
    }
    setFileName(f ? f.name : "");
    setErrors((x) => ({ ...x, resume: "" }));
  };

  const depts = [ALL_DEPTS, ...uniq(jobs.map((j) => j.dept))];
  const locs = [ALL_LOCS, ...uniq(jobs.flatMap((j) => j.location))];
  const viewing = jobs.find((j) => j.title === openJob);

  return (
    <>
      <div className="jb-tools">
        <label className="jb-search">
          <Search />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search roles, teams or cities" aria-label="Search openings" />
        </label>
        <div className="jb-chips" role="group" aria-label="Department">
          {depts.map((d) => (<button key={d} type="button" aria-pressed={dept === d} onClick={() => setDept(d)}>{d === ALL_DEPTS ? "All teams" : d}<b>{d === ALL_DEPTS ? jobs.length : jobs.filter((j) => j.dept === d).length}</b></button>))}
        </div>
        <div className="jb-chips" role="group" aria-label="Location">
          {locs.map((l) => (<button key={l} type="button" aria-pressed={loc === l} onClick={() => setLoc(l)}>{l === ALL_LOCS ? "Everywhere" : l}</button>))}
        </div>
      </div>
      <p className="jb-count" aria-live="polite">Showing <b>{list.length}</b> of <b>{jobs.length}</b> open roles</p>

      <ul className="jb-grid">
        {list.map((j, n) => (
          <li key={j.title}>
            <button type="button" className="jb-card" onClick={() => setOpenJob(j.title)}>
              <span className="jb-card-top"><span className="jb-dept">{j.dept}</span><span className="jb-n">{String(n + 1).padStart(2, "0")}</span></span>
              <h3>{j.title}</h3>
              <p>{j.summary}</p>
              <span className="jb-tags"><span>{j.location.join(" · ")}</span><span>{j.experience}</span><span>{j.type}</span></span>
              <span className="jb-foot"><span>{j.salary}</span><span className="jb-go">View role <ArrowRight size={15} /></span></span>
            </button>
          </li>
        ))}
        <li>
          <button type="button" className="jb-card jb-card--open" onClick={() => apply("General Application")}>
            <span className="jb-card-top"><span className="jb-dept">Any team</span></span>
            <h3>Don&rsquo;t see the right role?</h3>
            <p>Share your resume anyway — we&rsquo;re happy to keep your details on file for future opportunities.</p>
            <span className="jb-foot"><span /><span className="jb-go">Submit Your Resume <ArrowRight size={15} /></span></span>
          </button>
        </li>
      </ul>
      {list.length === 0 && (
        <p className="jobs-empty">No roles match your search right now. You can still <button type="button" className="text-link" onClick={() => apply("General Application")}>send us your resume</button> and we&rsquo;ll reach out when a suitable role opens.</p>
      )}

      <Dialog open={!!viewing && !applying} onClose={() => setOpenJob(null)} labelledBy="job-title" wide>
        {viewing && (
          <div className="jb-detail">
            <p className="eyebrow">{viewing.dept} · {viewing.type}</p>
            <h2 className="dialog-title" id="job-title">{viewing.title}</h2>
            <dl className="jb-facts">
              <div><dt>Location</dt><dd>{viewing.location.join(" / ")}</dd></div>
              <div><dt>Experience</dt><dd>{viewing.experience}</dd></div>
              <div><dt>Salary</dt><dd>{viewing.salary}</dd></div>
            </dl>
            <p>{viewing.summary}</p>
            <div className="jb-lists">
              <div><h4>Key Responsibilities</h4><ul>{viewing.duties.map((x) => (<li key={x}><Check size={15} /> {x}</li>))}</ul></div>
              <div><h4>Requirements</h4><ul>{viewing.needs.map((x) => (<li key={x}><Check size={15} /> {x}</li>))}</ul></div>
            </div>
            <button type="button" className="btn btn--gold" onClick={() => { const t = viewing.title; setOpenJob(null); apply(t); }}>Apply Now <ArrowRight size={16} /></button>
          </div>
        )}
      </Dialog>

      <Dialog open={applying} onClose={close} labelledBy="apply-title" wide>
        <p className="eyebrow">Apply Now</p>
        <h2 className="dialog-title" id="apply-title">{position || "General Application"}</h2>
        {sent ? (
          <div className="form-success" role="status">
            <span className="form-success-icon"><Check size={22} /></span>
            <h3>Thank you for applying</h3>
            <p>Your email app has opened with your details filled in. Please attach your resume and press send to <a href={`mailto:${site.email.hr}`}>{site.email.hr}</a>. Our HR team will review it and get in touch if your profile matches the role.</p>
            <button type="button" className="btn btn--ink" onClick={close}>Done</button>
          </div>
        ) : (
          <form className="form" onSubmit={onSubmit} noValidate>
            <div className="form-row">
              <label className="field"><span className="field-label">Full Name *</span><input name="name" autoComplete="name" placeholder="Your full name" aria-invalid={!!errors.name} />{errors.name && <span className="field-error" role="alert">{errors.name}</span>}</label>
              <label className="field"><span className="field-label">Mobile Number *</span><input name="phone" type="tel" autoComplete="tel" placeholder="+91" aria-invalid={!!errors.phone} />{errors.phone && <span className="field-error" role="alert">{errors.phone}</span>}</label>
            </div>
            <div className="form-row">
              <label className="field"><span className="field-label">Email ID *</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={!!errors.email} />{errors.email && <span className="field-error" role="alert">{errors.email}</span>}</label>
              <label className="field"><span className="field-label">Current Location *</span><input name="city" placeholder="e.g. Mathura" aria-invalid={!!errors.city} />{errors.city && <span className="field-error" role="alert">{errors.city}</span>}</label>
            </div>
            <div className="form-row">
              <div>
                <Select label="Position Applied For" required options={[...jobs.map((j) => j.title), "General Application"]} value={position} onChange={setPosition} invalid={!!errors.position} />
                {errors.position && <span className="field-error" role="alert">{errors.position}</span>}
              </div>
              <div>
                <Select label="Experience in Real Estate" required options={experienceOptions} value={experience} onChange={setExperience} invalid={!!errors.experience} />
                {errors.experience && <span className="field-error" role="alert">{errors.experience}</span>}
              </div>
            </div>
            <div className="field">
              <span className="field-label" id="resume-label">Resume (PDF / DOC, max 5 MB) *</span>
              <label className="upload">
                <input type="file" className="sr-only" accept=".pdf,.doc,.docx" onChange={onFile} aria-labelledby="resume-label" />
                <span>{fileName || "Click to choose your resume"}</span>
              </label>
              {errors.resume && <span className="field-error" role="alert">{errors.resume}</span>}
            </div>
            <label className="check">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              <span className="check-box" aria-hidden><Check size={13} /></span>
              <span>I agree to Laadli Group processing my details for recruitment purposes, as described in the <Link href="/privacy-policy/">Privacy Policy</Link>.</span>
            </label>
            {errors.consent && <span className="field-error" role="alert">{errors.consent}</span>}
            <button type="submit" className="btn btn--gold">Submit Application <ArrowRight size={16} /></button>
            <p className="form-note">Submitting opens your email app with these details filled in; attach your resume there and press send.</p>
          </form>
        )}
      </Dialog>
    </>
  );
}
