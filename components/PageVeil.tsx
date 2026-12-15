"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

/*
  Page transitions. When a visitor follows a link to another page on the
  site, a veil the colour of the Yamuna at night draws up over the page with
  the feather at its centre; the next page loads behind it and the veil lifts
  away. Hash links, new-tab clicks, downloads and external links are left
  alone, and with reduced motion the browser navigates normally.
*/
export default function PageVeil() {
  const router = useRouter();
  const pathname = usePathname();
  const [state, setState] = useState<"idle" | "cover" | "lift">("idle");
  const busy = useRef(false);

  // A new page has arrived: lift the veil.
  useEffect(() => {
    if (!busy.current) return;
    busy.current = false;
    setState("lift");
    const t = window.setTimeout(() => setState("idle"), 1000);
    return () => window.clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (document.documentElement.classList.contains("motion-off")) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      const samePage = url.pathname.replace(/\/$/, "") === window.location.pathname.replace(/\/$/, "");
      if (samePage) return; // same page (incl. hash jumps): let it scroll
      // Capture phase: take over before next/link navigates instantly.
      e.preventDefault();
      e.stopPropagation();
      busy.current = true;
      setState("cover");
      window.setTimeout(() => router.push(url.pathname + url.search + url.hash), 620);
      // Safety: never leave the veil down if navigation stalls.
      window.setTimeout(() => { if (busy.current) { busy.current = false; setState("lift"); } }, 6000);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return (
    <div className={`veil veil--${state}`} aria-hidden>
      <div className="veil-inner">
        <img src="/brand/mor-pankh-240.webp" alt="" width={185} height={240} />
        <p lang="hi">राधे राधे</p>
      </div>
    </div>
  );
}
