"use client";

import { useState } from "react";
import Picture from "./Picture";
import { amenities } from "@/lib/content";

/** Amenity names set as an index; the photograph follows the active name. */
export default function Amenities() {
  const [active, setActive] = useState(0);
  return (
    <div className="am">
      <ul className="am-list">
        {amenities.map((a, i) => (
          <li key={a.name}>
            <button
              type="button"
              className={`am-item${i === active ? " is-active" : ""}`}
              aria-pressed={i === active}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <span className="am-index">{String(i + 1).padStart(2, "0")}</span>
              <span className="am-name">{a.name}</span>
            </button>
            {/* phone/tablet: each amenity carries its own photograph */}
            <div className="am-inline">
              <div className="frame"><Picture name={a.image} alt={a.name} sizes="(min-width: 1024px) 1px, 92vw" /></div>
              <p>{a.line}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="am-stage" aria-hidden>
        <div className="am-frame frame" data-clip="arch">
          {amenities.map((a, i) => (
            <Picture key={a.name} name={a.image} alt="" sizes="(min-width: 1024px) 40vw, 1px" className={i === active ? "is-active" : ""} />
          ))}
          <span className="frame-note">Representative image</span>
        </div>
        <p className="am-line" key={active}>{amenities[active].line}</p>
      </div>
    </div>
  );
}
