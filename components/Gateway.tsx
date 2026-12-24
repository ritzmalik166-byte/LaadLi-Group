"use client";

import { useEffect } from "react";

declare global { interface Window { __lotusStart?: number } }

// The SVG grows from a closed bud while the first page is prepared.
// The inline boot script sets a hard deadline even if hydration fails.
function dismiss() {
  document.documentElement.classList.remove("lotus-loading");
}

export default function Gateway() {
  useEffect(() => {
    if (!document.documentElement.classList.contains("lotus-loading")) return;
    const finish = () => dismiss();
    const skip = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Tab") dismiss();
    };
    const timer = window.setTimeout(finish, Math.max(0, 1750 - (performance.now() - (window.__lotusStart ?? 0))));
    window.addEventListener("keydown", skip);
    window.addEventListener("wheel", finish, { passive: true, once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("wheel", finish);
    };
  }, []);

  return (
    <div className="lotus-loader" onClick={dismiss}>
      <div className="lotus-mark" role="status">
        <svg viewBox="0 0 220 162" aria-hidden="true">
          <defs>
            <linearGradient id="petal" x2="0" y2="1">
              <stop stopColor="#ffdbc6" />
              <stop offset=".55" stopColor="#e9858e" />
              <stop offset="1" stopColor="#991f47" />
            </linearGradient>
          </defs>
          <g stroke="#b98745" fill="none">
            <circle cx="110" cy="86" r="72" strokeDasharray="1 6" strokeWidth="2.5"/>
            <circle cx="110" cy="86" r="63" opacity=".6"/>
            <path d="M110 0v20M100 10h20M20 91H0m220 0h-20" />
          </g>
          {[-72,72,-48,48,-25,25,0].map((angle,i) => (
            <g key={angle} transform={`rotate(${angle} 110 129)`}>
              <g className="bloom" style={{animationDelay: (6-i)*65+"ms", "--turn": -angle+"deg"} as React.CSSProperties}>
                <path d="M110 129Q65 96 110 40Q155 96 110 129Z" fill="url(#petal)" stroke="#fff5d9" strokeWidth="2" />
                <path d="M110 122V65" stroke="#ffe8bb" opacity=".65" />
              </g>
            </g>
          ))}
        </svg>
        <p lang="hi">श्री राधे</p>
        <span>Laadli Group</span>
      </div>
      <button type="button" onClick={dismiss}>Skip intro</button>
    </div>
  );
}
