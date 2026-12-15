"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Close } from "./Icons";
import { lockScroll } from "./Motion";

type Props = { open: boolean; onClose: () => void; labelledBy: string; children: ReactNode; wide?: boolean };

/** Accessible modal: focus is trapped, Escape and backdrop close it. */
export default function Dialog({ open, onClose, labelledBy, children, wide }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    lockScroll(true);
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>("input, button.select-button, textarea")?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const items = panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([type="hidden"]), textarea, [tabindex="0"]');
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      lockScroll(false);
      lastFocus.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="dialog" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`dialog-panel${wide ? " dialog-panel--wide" : ""}`} role="dialog" aria-modal="true" aria-labelledby={labelledBy} ref={panel} data-lenis-prevent>
        <button type="button" className="dialog-close" onClick={onClose} aria-label="Close"><Close /></button>
        {children}
      </div>
    </div>
  );
}
