"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { lockScroll } from "./Motion";

export const ENTER_EVENT = "laadli:enter";
const SEEN_KEY = "laadli-entered";

/** True while the opening gateway is on screen (set by the boot script in app/layout.tsx). */
export const isGated = () => typeof document !== "undefined" && document.documentElement.classList.contains("is-gate");

/*
  The opening gateway — the visitor arrives at the bank of the Yamuna at
  sunset, Shri Krishna with the flute, a peacock feather drifting in the
  light. Nothing moves on until they choose ENTER EXPERIENCE; the camera then
  travels into the scene and the homepage film takes over.

  It is shown on a first visit and again after a week away, so returning
  visitors are not interrupted. Escape enters quietly.
*/
export default function Gateway() {
  const [opening, setOpening] = useState(false);
  const [withFlute, setWithFlute] = useState(false);
  const enterBtn = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const done = useRef(false);

  const enter = useCallback((sound: boolean) => {
    if (done.current) return;
    done.current = true;
    try { localStorage.setItem(SEEN_KEY, String(Date.now())); } catch {}
    setOpening(true);
    window.dispatchEvent(new CustomEvent(ENTER_EVENT, { detail: { sound } }));
    const reduce = document.documentElement.classList.contains("motion-off");
    window.setTimeout(() => {
      document.documentElement.classList.remove("is-gate");
      lockScroll(false);
    }, reduce ? 450 : 2300);
  }, []);

  useEffect(() => {
    if (!isGated()) return;
    window.__gateReady = true;
    lockScroll(true);
    const t = window.setTimeout(() => enterBtn.current?.focus({ preventScroll: true }), 1600);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") enter(false);
      if (e.key === "Tab" && root.current) {
        const items = Array.from(root.current.querySelectorAll<HTMLElement>("button, input"));
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { window.clearTimeout(t); document.removeEventListener("keydown", onKey); };
  }, [enter]);

  return (
    <div ref={root} className={`gw${opening ? " is-opening" : ""}`} role="dialog" aria-modal="true" aria-labelledby="gw-title" aria-describedby="gw-line">
      <div className="gw-scene" aria-hidden>
        <span className="gw-sun" />
        <span className="gw-mandala" />
      </div>
      <div className="gw-light" aria-hidden />
      <div className="gw-vignette" aria-hidden />
      <img className="gw-feather" src="/brand/mor-pankh-900.webp" alt="" width={695} height={900} aria-hidden decoding="async" />

      <div className="gw-content">
        <p className="gw-mantra" lang="hi" aria-label="राधे राधे">
          {"राधे राधे".split(" ").map((w, i) => (<span key={i} style={{ "--d": `${0.5 + i * 0.35}s` } as React.CSSProperties}>{w}</span>))}
        </p>
        <p className="gw-welcome">Welcome to the Divine World of</p>
        <h2 className="gw-title" id="gw-title">Laadli Group</h2>
        <p className="gw-line" id="gw-line">Where Life Meets <em>Divine Grace.</em></p>
        <div className="gw-actions">
          <button ref={enterBtn} type="button" className="gw-enter" onClick={() => enter(withFlute)}>
            <span className="gw-enter-ring" aria-hidden />
            <span className="gw-enter-label">Enter Experience</span>
          </button>
          <label className="gw-flute">
            <input type="checkbox" checked={withFlute} onChange={(e) => setWithFlute(e.target.checked)} />
            <span className="gw-flute-switch" aria-hidden />
            <span>Enter with the flute</span>
          </label>
        </div>
      </div>
      <p className="gw-places" aria-hidden><span>Vrindavan</span><span>Barsana</span><span>Govardhan</span><span>Yamuna</span></p>
    </div>
  );
}

declare global {
  interface Window { __gateReady?: boolean }
}
