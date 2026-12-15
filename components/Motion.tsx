"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/*
  The motion language. Pages stay server-rendered and opt in with data
  attributes; each kind of content has its own movement rather than one
  fade used everywhere.

    data-split              heading — words rise from behind a mask with a slight turn
    data-fill               statement — words brighten one by one as you read (scroll-linked)
    data-reveal             text block — comes into focus (soft blur to sharp)
    data-stagger            list — items settle into place one after another
    data-clip="rise|center|side|arch"   image frame — opens like a curtain, a window, a page or an arch
    data-parallax="12"      photograph drifts ±N% inside its frame
    data-zoom               photograph eases from close to wide as the section passes
    data-count="1200"       number counts up once
    data-hscroll            pinned horizontal gallery (pointer devices, ≥1024px)
    data-expand             film window widens to full bleed as you scroll
    data-stack              cards pin and stack, the earlier one receding
    data-letters            large initials turn up into place like carved stone
    data-drift="-8"         element floats against the scroll (in % of its height)

  Everything is skipped for prefers-reduced-motion; CSS then shows content as is.
*/

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lenis?: Lenis;
    __motion?: boolean;
  }
}

/** Wrap each word in a mask so it can slide up. Keeps inline tags such as <em>. */
export function splitWords(el: HTMLElement) {
  if (el.dataset.splitDone) return;
  el.dataset.splitDone = "1";
  const walk = (node: Node) => {
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        for (const part of (child.textContent || "").split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(" "));
          else {
            const mask = document.createElement("span");
            mask.className = "w";
            const inner = document.createElement("span");
            inner.className = "wi";
            inner.textContent = part;
            mask.appendChild(inner);
            frag.appendChild(mask);
          }
        }
        node.replaceChild(frag, child);
      } else if (child.nodeType === Node.ELEMENT_NODE && (child as Element).tagName !== "BR") {
        walk(child);
      }
    }
  };
  walk(el);
}

export default function Motion() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  // Smooth scrolling on pointer devices; touch keeps its native momentum.
  useEffect(() => {
    window.__motion = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09, anchors: { offset: -80 }, syncTouch: false });
    lenisRef.current = lenis;
    window.__lenis = lenis;
    if (document.documentElement.classList.contains("is-gate") || document.documentElement.classList.contains("scroll-locked")) lenis.stop();
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  // Per-page choreography.
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("motion-off");
      return;
    }
    if (!window.location.hash) lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    lenisRef.current?.resize();

    const gated = root.classList.contains("is-gate");
    const mm = gsap.matchMedia();
    const q = <T extends HTMLElement = HTMLElement>(sel: string) => Array.from(document.querySelectorAll<T>(`#main ${sel}`));

    const ctx = gsap.context(() => {
      // Inner-page header: the photograph settles while the title rises.
      const intro = gsap.timeline({ paused: true });
      const heroImg = document.querySelector("#main [data-hero-image]");
      if (heroImg) intro.fromTo(heroImg, { scale: 1.2, filter: "brightness(0.6)" }, { scale: 1, filter: "brightness(1)", duration: 2.6, ease: "power2.out" }, 0);
      q("[data-hero-title]").forEach((el) => {
        splitWords(el);
        gsap.set(el, { opacity: 1 });
        intro.fromTo(el.querySelectorAll(".wi"), { yPercent: 120, rotate: 3 }, { yPercent: 0, rotate: 0, duration: 1.4, ease: "expo.out", stagger: 0.06 }, 0.3);
      });
      if (q("[data-hero-fade]").length) intro.fromTo(q("[data-hero-fade]"), { opacity: 0, filter: "blur(8px)" }, { opacity: 1, filter: "blur(0px)", duration: 1.2, ease: "power2.out", stagger: 0.1 }, 0.8);
      if (gated) window.addEventListener("laadli:enter", () => intro.delay(1.1).play(), { once: true });
      else intro.delay(0.35).play();

      // Headings: words rise from behind a mask with a slight turn.
      q("[data-split]").forEach((el) => {
        splitWords(el);
        gsap.set(el, { opacity: 1 });
        gsap.fromTo(el.querySelectorAll(".wi"), { yPercent: 115, rotate: 5, transformOrigin: "0% 100%" }, {
          yPercent: 0, rotate: 0, duration: 1.3, ease: "expo.out", stagger: 0.05,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // Statements: each word brightens as the reader reaches it.
      q("[data-fill]").forEach((el) => {
        splitWords(el);
        gsap.set(el, { opacity: 1 });
        gsap.fromTo(el.querySelectorAll(".wi"), { opacity: 0.14 }, {
          opacity: 1, ease: "none", stagger: 0.1,
          scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 45%", scrub: 0.5 },
        });
      });

      // Text blocks come into focus.
      q("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 14, filter: "blur(10px)" }, {
          opacity: 1, y: 0, filter: "blur(0px)", duration: 1.25, ease: "power2.out", delay: parseFloat(el.dataset.delay || "0"),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          clearProps: "filter",
        });
      });

      // Lists settle into place.
      q("[data-stagger]").forEach((el) => {
        gsap.fromTo(el.children, { opacity: 0, y: 40, scale: 0.97 }, {
          opacity: 1, y: 0, scale: 1, duration: 1.1, ease: "expo.out", stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });

      // Image frames, four ways of opening.
      const shapes: Record<string, [string, string]> = {
        rise: ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"],
        center: ["inset(22% 22% 22% 22%)", "inset(0% 0% 0% 0%)"],
        side: ["inset(0% 100% 0% 0%)", "inset(0% 0% 0% 0%)"],
        arch: ["inset(60% 30% 0% 30% round 50% 50% 0 0)", "inset(0% 0% 0% 0% round 50% 50% 0 0)"],
      };
      q("[data-clip]").forEach((el) => {
        const [from, to] = shapes[el.dataset.clip || "rise"] || shapes.rise;
        const img = el.querySelector("img, video");
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } });
        tl.fromTo(el, { clipPath: from }, { clipPath: to, duration: 1.6, ease: "expo.inOut" });
        if (img && !img.hasAttribute("data-parallax")) tl.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 2.1, ease: "expo.out" }, 0.15);
      });

      // Photographs drift inside their frames.
      q("[data-parallax]").forEach((el) => {
        const amount = parseFloat(el.dataset.parallax || "10");
        gsap.fromTo(el, { yPercent: -amount }, {
          yPercent: amount, ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      // Wide photographs ease from close to wide.
      q("[data-zoom]").forEach((el) => {
        const img = el.querySelector("img, video") || el;
        gsap.fromTo(img, { scale: 1.28 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });

      // Elements floating against the scroll.
      q("[data-drift]").forEach((el) => {
        gsap.fromTo(el, { yPercent: 0 }, { yPercent: parseFloat(el.dataset.drift || "-10"), ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });

      // Counters.
      q("[data-count]").forEach((el) => {
        const target = parseInt(el.dataset.count || "0", 10);
        const state = { v: 0 };
        gsap.to(state, {
          v: target, duration: 2.2, ease: "power3.out",
          onUpdate: () => { el.textContent = Math.round(state.v).toLocaleString("en-IN"); },
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });

      // Carved initials turn up into place.
      q("[data-letters]").forEach((el) => {
        gsap.fromTo(el.querySelectorAll("[data-letter]"), { rotateX: -95, opacity: 0, transformOrigin: "50% 100%", transformPerspective: 600 }, {
          rotateX: 0, opacity: 1, duration: 1.4, ease: "expo.out", stagger: 0.12,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      // Pinned horizontal gallery.
      mm.add("(min-width: 1024px) and (hover: hover)", () => {
        q("[data-hscroll]").forEach((pin) => {
          const track = pin.querySelector<HTMLElement>("[data-hscroll-track]");
          if (!track) return;
          const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
          pin.classList.add("is-pinned");
          const tween = gsap.to(track, {
            x: () => -distance(), ease: "none",
            scrollTrigger: { trigger: pin, pin: true, scrub: 0.8, start: "top top", end: () => "+=" + distance(), invalidateOnRefresh: true, anticipatePin: 1 },
          });
          // Each photograph turns gently as it travels across.
          track.querySelectorAll<HTMLElement>("[data-hcard]").forEach((card) => {
            const img = card.querySelector("img");
            if (img) gsap.fromTo(img, { scale: 1.32, xPercent: 6 }, { scale: 1.2, xPercent: -6, ease: "none", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
          });
          const bar = pin.querySelector<HTMLElement>("[data-hscroll-bar]");
          if (bar) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: pin, start: "top top", end: () => "+=" + distance(), scrub: true } });
          return () => { tween.kill(); pin.classList.remove("is-pinned"); };
        });
      });

      // Film window widens to full bleed.
      q("[data-expand]").forEach((el) => {
        const frame = el.querySelector<HTMLElement>("[data-expand-frame]");
        if (!frame) return;
        mm.add("(min-width: 820px)", () => {
          gsap.fromTo(frame, { clipPath: "inset(16% 26% 16% 26% round 280px 280px 0px 0px)" }, {
            clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)", ease: "none",
            scrollTrigger: { trigger: el, start: "top top", end: "+=110%", scrub: 0.6, pin: true, anticipatePin: 1 },
          });
          const copy = el.querySelector("[data-expand-copy]");
          if (copy) gsap.fromTo(copy, { opacity: 0, y: 40 }, { opacity: 1, y: 0, ease: "none", scrollTrigger: { trigger: el, start: "top top-=55%", end: "+=40%", scrub: true } });
        });
      });

      // Stacking cards: each project pins, the previous one recedes behind it.
      mm.add("(min-width: 900px)", () => {
        q("[data-stack]").forEach((list) => {
          const cards = Array.from(list.children) as HTMLElement[];
          cards.forEach((card, i) => {
            // Arriving: the card comes up out of shade into full light as it settles in view.
            if (i > 0) gsap.fromTo(card.firstElementChild,
              { filter: "brightness(0.6) saturate(0.75)" },
              { filter: "brightness(1) saturate(1)", ease: "none",
                scrollTrigger: { trigger: card, start: "top bottom", end: "top 35%", scrub: true } });
            // Leaving: the previous card only eases back in scale — it never darkens.
            if (i === cards.length - 1) return;
            gsap.to(card.firstElementChild, {
              scale: 0.94, ease: "none",
              scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 12%", scrub: true },
            });
          });
        });
      });

      // Depth on pointer devices: framed pictures lean toward the cursor.
      mm.add("(hover: hover) and (pointer: fine)", () => {
        const cleanups: (() => void)[] = [];
        q("[data-tilt]").forEach((el) => {
          gsap.set(el, { transformPerspective: 1200 });
          const rx = gsap.quickTo(el, "rotationX", { duration: 1, ease: "power3.out" });
          const ry = gsap.quickTo(el, "rotationY", { duration: 1, ease: "power3.out" });
          const onMove = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            ry(((e.clientX - r.left) / r.width - 0.5) * 6);
            rx(-((e.clientY - r.top) / r.height - 0.5) * 5);
          };
          const onLeave = () => { rx(0); ry(0); };
          el.addEventListener("pointermove", onMove);
          el.addEventListener("pointerleave", onLeave);
          cleanups.push(() => { el.removeEventListener("pointermove", onMove); el.removeEventListener("pointerleave", onLeave); });
        });
        return () => cleanups.forEach((fn) => fn());
      });
    });

    // Pins must be measured top to bottom.
    ScrollTrigger.sort();
    root.classList.add("motion-ready");
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 500);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    // Fonts change line lengths; measure again once they are in.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      window.clearTimeout(refresh);
      window.removeEventListener("load", onLoad);
      mm.revert();
      ctx.revert();
    };
  }, [pathname]);

  return null;
}

/** Pause/resume smooth scroll while an overlay (menu, dialog, gateway) is open. */
export function lockScroll(locked: boolean) {
  if (typeof window === "undefined") return;
  if (locked) window.__lenis?.stop();
  else window.__lenis?.start();
  document.documentElement.classList.toggle("scroll-locked", locked);
}
