"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Picture from "./Picture";
import { EnquireButton } from "./Enquiry";
import { lockScroll } from "./Motion";
import { Phone, Instagram, Facebook, LinkedIn, ArrowUpRight } from "./Icons";
import { nav, site } from "@/lib/site";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="logo" aria-label="Laadli Group — home" onClick={onClick}>
      <img src="/images/emblem.webp" alt="" width={44} height={44} />
      <span className="logo-text">
        <span className="logo-name">Laadli Group</span>
        <span className="logo-tag">Where Dreams Come Home</span>
      </span>
    </Link>
  );
}

// The pages offered in the bar on wide screens; the full list lives in the menu.
const barLinks = ["/about/", "/projects/", "/life-at-laadli/", "/vrindavan/", "/contact/"];
const barLabels: Record<string, string> = { "/vrindavan/": "Vrindavan" };

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(0);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLUListElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);

  const items = barLinks.map((href) => ({ href, label: barLabels[href] || nav.find((n) => n.href === href)?.label || href }));
  const here = pathname.endsWith("/") ? pathname : `${pathname}/`;

  // Slide the gold indicator under a link (or the current page).
  const moveIndicator = useCallback((target?: HTMLElement | null) => {
    const ul = bar.current, ind = indicator.current;
    if (!ul || !ind) return;
    const el = target ?? ul.querySelector<HTMLElement>("a.is-current");
    if (!el) { ind.style.opacity = "0"; return; }
    const r = el.getBoundingClientRect(), p = ul.getBoundingClientRect();
    ind.style.opacity = "1";
    ind.style.transform = `translateX(${r.left - p.left}px) scaleX(${r.width / 100})`;
  }, []);

  useIsoLayoutEffect(() => { moveIndicator(); }, [pathname, moveIndicator]);
  useEffect(() => {
    const onResize = () => moveIndicator();
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(() => moveIndicator());
    return () => window.removeEventListener("resize", onResize);
  }, [moveIndicator]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const hero = document.querySelector<HTMLElement>(".hero, .page-hero");
      const edge = hero ? Math.max(120, hero.offsetHeight * 0.6) : 40;
      setScrolled(y > edge);
      setHidden(y > edge + 200 && y > last + 4 ? true : y < last - 4 ? false : (h) => h);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const active = nav.findIndex((n) => n.href === (pathname.endsWith("/") ? pathname : `${pathname}/`));
    setPreview(active < 0 ? 0 : active);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); }
      if (e.key === "Tab" && menu.current) {
        const els = [toggle.current!, ...Array.from(menu.current.querySelectorAll<HTMLElement>("a[href], button"))];
        const first = els[0], lastEl = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
        else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, pathname]);

  return (
    <>
      <header className={`header${scrolled ? " is-scrolled" : ""}${hidden && !open ? " is-hidden" : ""}${open ? " is-open" : ""}`}>
        <div className="header-inner">
          <Logo />

          <nav className="header-nav" aria-label="Primary">
            <ul ref={bar} onMouseLeave={() => moveIndicator()}>
              {items.map((item) => {
                const current = here.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={current ? "is-current" : undefined}
                      aria-current={current ? "page" : undefined}
                      onMouseEnter={(e) => moveIndicator(e.currentTarget)}
                      onFocus={(e) => moveIndicator(e.currentTarget)}
                      onBlur={() => moveIndicator()}
                    >{item.label}</Link>
                  </li>
                );
              })}
              <span ref={indicator} className="header-indicator" aria-hidden />
            </ul>
          </nav>

          <div className="header-actions">
            <a href={site.phone.href} className="header-phone" aria-label={`Call ${site.phone.display}`}>
              <Phone size={15} /><span>{site.phone.display}</span>
            </a>
            <EnquireButton className="btn btn--gold btn--small header-enquire">Enquire</EnquireButton>
            <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((o) => !o)}>
              <span className="menu-toggle-label">{open ? "Close" : "Menu"}</span>
              <span className="menu-toggle-bars" aria-hidden><span /><span /><span /></span>
            </button>
          </div>
        </div>
      </header>

      <div className={`menu${open ? " is-open" : ""}`} id="site-menu" ref={menu} aria-hidden={!open} inert={!open} data-lenis-prevent>
        <div className="menu-curtain" aria-hidden />
        <div className="menu-inner">
          <nav className="menu-nav" aria-label="Main">
            <p className="menu-greeting" lang="hi">राधे राधे</p>
            <ul>
              {nav.map((item, i) => (
                <li key={item.href} style={{ "--i": i } as React.CSSProperties}>
                  <Link
                    href={item.href}
                    className={`menu-link${here === item.href ? " is-current" : ""}`}
                    aria-current={here === item.href ? "page" : undefined}
                    onMouseEnter={() => setPreview(i)}
                    onFocus={() => setPreview(i)}
                    onClick={() => setOpen(false)}
                  >
                    <span className="menu-index">{String(i + 1).padStart(2, "0")}</span>
                    <span className="menu-label">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <aside className="menu-aside">
            <div className="menu-preview" aria-hidden>
              {nav.map((item, i) => (
                <Picture key={item.href} name={item.image} alt="" sizes="(min-width: 1024px) 34vw, 1px" className={i === preview ? "is-active" : ""} />
              ))}
            </div>
            <div className="menu-contact">
              <div>
                <p className="menu-contact-label">Sales Enquiries</p>
                <a href={site.phone.href}>{site.phone.display}</a>
                <a href={`mailto:${site.email.sales}`}>{site.email.sales}</a>
              </div>
              <div>
                <p className="menu-contact-label">Visit</p>
                <a href={site.offices.corporate.map} target="_blank" rel="noopener noreferrer">Vrindavan, Mathura <ArrowUpRight size={13} /></a>
                <p className="menu-hours">{site.hours}</p>
              </div>
              <div>
                <p className="menu-contact-label">Follow</p>
                <div className="socials">
                  <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram /></a>
                  <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook /></a>
                  <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedIn /></a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
