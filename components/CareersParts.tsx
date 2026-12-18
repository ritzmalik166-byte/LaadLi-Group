"use client";

import { useEffect, useState } from "react";
import { Check } from "./Icons";

type Item = { title: string; text: string };

/** C·O·R·E — the four letters are buttons; the chosen value opens beside them. Cycles on its own until touched. */
export function CoreValues({ values }: { values: { letter: string; title: string; text: string }[] }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % values.length), 4200);
    return () => clearInterval(t);
  }, [auto, values.length]);
  const pick = (n: number) => { setAuto(false); setI(n); };
  const v = values[i];
  return (
    <div className="core">
      <div className="core-letters" role="tablist" aria-label="Our values">
        {values.map((x, n) => (
          <button key={x.title} type="button" role="tab" aria-selected={n === i} className={n === i ? "is-on" : ""}
            onClick={() => pick(n)} onMouseEnter={() => pick(n)} onFocus={() => pick(n)}>
            {x.letter}
          </button>
        ))}
      </div>
      <div className="core-panel" role="tabpanel" aria-live="polite" key={v.title}>
        <span className="core-count">{String(i + 1).padStart(2, "0")} / {String(values.length).padStart(2, "0")}</span>
        <h3>{v.title}</h3>
        <p>{v.text}</p>
        {auto && <span className="core-timer" aria-hidden />}
      </div>
    </div>
  );
}

/** Three panels side by side; the one you point at (or tap) opens wide. */
export function DifferencePanels({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="diff">
      {items.map((d, n) => (
        <li key={d.title} className={n === open ? "is-open" : ""} onMouseEnter={() => setOpen(n)}>
          <button type="button" aria-expanded={n === open} onClick={() => setOpen(n)} onFocus={() => setOpen(n)}>
            <span className="diff-n">{String(n + 1).padStart(2, "0")}</span>
            <span className="diff-title">{d.title}</span>
          </button>
          <p inert={n !== open}>{d.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** Making an Impact: a tab per theme. */
export function ImpactTabs({ items }: { items: (Item & { tag: string })[] }) {
  const [i, setI] = useState(0);
  return (
    <div className="impact">
      <div className="impact-tabs" role="tablist">
        {items.map((d, n) => (
          <button key={d.tag} type="button" role="tab" aria-selected={n === i} className={n === i ? "is-on" : ""} onClick={() => setI(n)}>
            <span>{String(n + 1).padStart(2, "0")}</span>{d.tag}
          </button>
        ))}
      </div>
      <div className="impact-body" role="tabpanel" key={i}>
        <h3>{items[i].title}</h3>
        <p>{items[i].text}</p>
      </div>
    </div>
  );
}

/** A contact value with a one-tap copy button. */
export function CopyLine({ label, value, href }: { label: string; value: string; href: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setDone(true); setTimeout(() => setDone(false), 1800); } catch { /* clipboard blocked */ }
  };
  return (
    <div className="copy-line">
      <small>{label}</small>
      <a href={href}>{value}</a>
      <button type="button" onClick={copy} aria-label={`Copy ${label}`}>{done ? <><Check size={14} /> Copied</> : "Copy"}</button>
    </div>
  );
}
