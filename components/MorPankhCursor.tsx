"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = 'a[href], button:not([disabled]), [role="button"], label, summary, .select-option, [data-cursor="hover"]';
const TEXT_ENTRY = 'input:not([type="checkbox"]):not([type="radio"]):not([type="file"]), textarea, [contenteditable="true"]';

/*
  The Mor Pankh cursor — a real Indian peafowl feather (public-domain scan,
  cut out by hand) that follows the pointer.

  A small gold point sits exactly where the pointer is, so aiming is always
  precise; the feather trails a little behind and to the side, swaying with
  the speed and direction of the hand. Over links and buttons it turns and
  lifts slightly, and the point opens into a ring.

  Everything runs in one requestAnimationFrame loop writing transforms
  directly, so React never re-renders on movement. It is only switched on for
  a fine pointer that can hover, and never with reduced motion. The system
  cursor returns over text fields so typing is unaffected, and the feather is
  pointer-events: none, so it can never block a click.
*/
export default function MorPankhCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const feather = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;
    const d = dot.current, f = feather.current;
    if (!d || !f) return;

    const root = document.documentElement;
    root.classList.add("has-pankh");

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const tail = { x: pos.x, y: pos.y };
    let angle = 0, lift = 0, scale = 1;
    let hovering = false, overText = false, visible = false, pressed = false;
    let raf = 0, lastX = pos.x;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      pos.x = e.clientX; pos.y = e.clientY;
      if (!visible) { visible = true; tail.x = pos.x; tail.y = pos.y; root.classList.add("pankh-on"); }
      const t = e.target as Element | null;
      hovering = !!t?.closest?.(INTERACTIVE);
      overText = !!t?.closest?.(TEXT_ENTRY);
      root.classList.toggle("pankh-hover", hovering && !overText);
      root.classList.toggle("pankh-text", overText);
    };
    const onLeave = () => { visible = false; root.classList.remove("pankh-on"); };
    const onDown = () => { pressed = true; };
    const onUp = () => { pressed = false; };

    const tick = () => {
      // The feather follows on a soft spring.
      tail.x += (pos.x - tail.x) * 0.16;
      tail.y += (pos.y - tail.y) * 0.16;
      // Sway: lean against the direction of travel, like a feather in air.
      const vx = pos.x - lastX; lastX += (pos.x - lastX) * 0.25;
      const targetAngle = Math.max(-28, Math.min(28, -vx * 0.9)) + (hovering ? -14 : 0);
      angle += (targetAngle - angle) * 0.1;
      lift += ((hovering ? -6 : 0) - lift) * 0.15;
      scale += ((pressed ? 0.86 : hovering ? 1.18 : 1) - scale) * 0.18;

      d.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      f.style.transform = `translate3d(${tail.x}px, ${tail.y + lift}px, 0) rotate(${angle}deg) scale(${scale})`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    raf = requestAnimationFrame(tick);

    // If the device changes (a tablet docked/undocked), switch off cleanly.
    const onChange = () => { if (!fine.matches || reduce.matches) cleanup(); };
    fine.addEventListener("change", onChange);
    reduce.addEventListener("change", onChange);

    function cleanup() {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      fine.removeEventListener("change", onChange);
      reduce.removeEventListener("change", onChange);
      root.classList.remove("has-pankh", "pankh-on", "pankh-hover", "pankh-text");
    }
    return cleanup;
  }, []);

  return (
    <>
      <div ref={feather} className="pankh" aria-hidden>
        <img src="/brand/mor-pankh-240.webp" alt="" width={185} height={240} decoding="async" />
      </div>
      <div ref={dot} className="pankh-dot" aria-hidden />
    </>
  );
}
