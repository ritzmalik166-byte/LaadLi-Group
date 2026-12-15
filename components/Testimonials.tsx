"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "./Icons";
import { testimonials } from "@/lib/content";

/** One testimonial at a time, set large. Arrow buttons, keyboard and swipe. */
export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const total = testimonials.length;
  const go = (d: number) => setIndex((i) => (i + d + total) % total);
  const t = testimonials[index];

  return (
    <div
      className="tm"
      onPointerDown={(e) => { startX.current = e.clientX; }}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
    >
      <div className="tm-stage" aria-live="polite">
        <figure className="tm-item" key={index}>
          <blockquote className="tm-quote">{t.quote}</blockquote>
          <figcaption className="tm-by">
            <span className="tm-name">{t.name}</span>
            <span className="tm-project">{t.project}</span>
          </figcaption>
        </figure>
      </div>
      <div className="tm-controls">
        <p className="tm-count" aria-hidden><span>{String(index + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}</p>
        <div className="tm-progress" aria-hidden><span style={{ transform: `scaleX(${(index + 1) / total})` }} /></div>
        <div className="tm-buttons">
          <button type="button" className="round-btn" onClick={() => go(-1)} aria-label="Previous testimonial"><ArrowLeft /></button>
          <button type="button" className="round-btn" onClick={() => go(1)} aria-label="Next testimonial"><ArrowRight /></button>
        </div>
      </div>
    </div>
  );
}
