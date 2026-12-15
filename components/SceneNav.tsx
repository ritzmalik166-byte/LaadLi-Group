"use client";

import { useEffect, useState } from "react";

const scenes = [
  { id: "opening", label: "The Yamuna" },
  { id: "philosophy", label: "The Philosophy" },
  { id: "vrindavan", label: "Vrindavan" },
  { id: "govindvan-film", label: "The Film" },
  { id: "projects", label: "The Homes" },
  { id: "amenities", label: "The Life" },
  { id: "story", label: "The Vision" },
  { id: "testimonials", label: "The Voices" },
  { id: "stories", label: "The Stories" },
];

/** Chapter index for the homepage film: shows the current scene and jumps between them. */
export default function SceneNav() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight * 0.5;
      let current = 0;
      scenes.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= mid) current = i;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="scenes" aria-label="Scenes">
      <p className="scenes-now" aria-hidden><span>{String(active + 1).padStart(2, "0")}</span>{scenes[active].label}</p>
      <ol>
        {scenes.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className={i === active ? "is-active" : ""} aria-current={i === active ? "true" : undefined} aria-label={`Scene ${i + 1}: ${s.label}`} />
          </li>
        ))}
      </ol>
    </nav>
  );
}
