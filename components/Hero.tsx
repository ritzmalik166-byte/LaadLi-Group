"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ENTER_EVENT, isGated } from "./Gateway";

gsap.registerPlugin(ScrollTrigger);

// Shri Radha Krishna beneath the kadamba — upscaled 4× with machine-learning
// super-resolution from the 720p source, then resampled, so it stays clean on large screens.
const FILMS = {
  hd: "/video/radha-krishna-1080.mp4", //  1920×1080, phones and laptops
  qhd: "/video/radha-krishna-1440.mp4", // 2560×1440, large / high-density screens
};

/** Pick the sharpest film the screen can actually show, without overspending on slow connections. */
function chooseFilm() {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const slow = conn?.saveData || (conn?.effectiveType && conn.effectiveType !== "4g");
  const pixels = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2);
  return !slow && pixels > 2300 ? FILMS.qhd : FILMS.hd;
}

/*
  The homepage opening. Shri Krishna's flute over the Yamuna at sunset — the
  first scene of Laadli Group's own Govindvan film, cut cleanly and encoded at
  full resolution. A sharp still is painted first and the film fades in over it
  once it is actually playing, so there is never a soft intermediate frame.

  On scroll the picture closes into the outline of a temple arch and the
  devotional line is revealed inside it.
*/
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const [sound, setSound] = useState(false);
  const [playing, setPlaying] = useState(false);

  const setFlute = (on: boolean) => {
    const a = audio.current;
    if (!a) return;
    if (on) { a.volume = 0.65; a.play().then(() => setSound(true)).catch(() => setSound(false)); }
    else { a.pause(); setSound(false); }
  };

  useEffect(() => {
    const el = root.current, v = video.current;
    if (!el || !v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    v.src = chooseFilm();
    const onPlaying = () => setPlaying(true);
    v.addEventListener("playing", onPlaying);
    const play = () => { if (!reduce) v.play().catch(() => {}); };

    // Pause the film when it is off screen.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) play();
      else { v.pause(); setFlute(false); }
    }, { threshold: 0.01 });

    const ctx = gsap.context(() => {
      // Entrance: the camera settles, the words rise from behind a mask line by line.
      const intro = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      intro
        .fromTo(".hero-media", { scale: 1.14 }, { scale: 1, duration: 3.2, ease: "power2.out" }, 0)
        .fromTo(".hero-veil", { opacity: 1 }, { opacity: 0, duration: 1.6, ease: "power1.out" }, 0)
        .fromTo(".hero-hud > *", { opacity: 0 }, { opacity: 1, duration: 1.2, stagger: 0.1 }, 1.8);

      const start = (delay: number) => { play(); if (reduce) intro.progress(1); else intro.delay(delay).play(); };
      if (isGated()) window.addEventListener(ENTER_EVENT, (e) => {
        start(1.2);
        if ((e as CustomEvent).detail?.sound) setFlute(true);
      }, { once: true });
      else start(0.15);

      if (reduce) return;

      // Scroll: the frame closes into a temple arch; the line of devotion appears inside it.
      const mm = gsap.matchMedia();
      mm.add({ wide: "(min-width: 820px)", narrow: "(max-width: 819px)" }, (c) => {
        const wide = c.conditions?.wide;
        const arch = wide ? "inset(9% 24% 0% 24% round 32px 32px 32px 32px)" : "inset(14% 7% 0% 7% round 24px 24px 24px 24px)";
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: el, start: "top top", end: "+=90%", scrub: 0.6, pin: true, anticipatePin: 1 },
        });
        tl.fromTo(".hero-frame", { clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)" }, { clipPath: arch, duration: 1 }, 0)
          .to(".hero-hud", { opacity: 0, duration: 0.25 }, 0)
          .fromTo(".hero-after", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.45 }, 0.5);
      });
    }, el);

    io.observe(el);
    return () => { v.removeEventListener("playing", onPlaying); io.disconnect(); ctx.revert(); };
  }, []);

  return (
    <section className="hero" id="opening" ref={root} aria-label="Laadli Group — opening film">
      <div className="hero-frame">
        <div className="hero-media">
          <picture>
            <source media="(max-width: 700px) and (orientation: portrait)" srcSet="/video/radha-krishna-poster-portrait.webp" />
            <source media="(max-width: 1280px)" srcSet="/video/radha-krishna-poster-1280.webp" />
            <img className="hero-poster" src="/video/radha-krishna-poster-2560.webp" alt="" width={2560} height={1440} fetchPriority="high" decoding="async" />
          </picture>
          <video
            ref={video}
            className={`hero-video${playing ? " is-playing" : ""}`}
            muted loop playsInline preload="auto" tabIndex={-1}
            aria-label="Shri Krishna plays the flute beside Shri Radha beneath a flowering kadamba tree at dusk"
          />
        </div>
        <div className="hero-grade" aria-hidden />
      </div>
      <div className="hero-veil" aria-hidden />
      <audio ref={audio} src="/video/radha-krishna-audio.m4a" loop preload="none" />

      <h1 className="sr-only">Laadli Group — Where Every Dream Finds Divine Grace</h1>

      <div className="hero-after" aria-hidden>
        <p className="hero-after-deva" lang="hi">राधे राधे</p>
        <p className="hero-after-line">More than homes — spaces inspired by <em>devotion, peace</em> and the timeless beauty of Vrindavan.</p>
      </div>

      <div className="hero-hud container">
        <p className="hero-slate"><span>Scene I</span>Shri Radha Krishna beneath the kadamba</p>
        <a href="#philosophy" className="hero-scroll" aria-label="Scroll to continue"><i aria-hidden /><span>Scroll</span></a>
        <button type="button" className="hero-sound" onClick={() => setFlute(!sound)} aria-pressed={sound}>
          <span className={`hero-sound-bars${sound ? " is-on" : ""}`} aria-hidden><i /><i /><i /><i /></span>
          {sound ? "Flute on" : "Flute off"}
        </button>
      </div>
    </section>
  );
}
