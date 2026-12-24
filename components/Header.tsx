"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Picture from "./Picture";
import { EnquireButton } from "./Enquiry";
import { lockScroll } from "./Motion";
import { Instagram, Facebook, LinkedIn, ArrowUpRight } from "./Icons";
import { nav, site } from "@/lib/site";

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="logo" aria-label="Laadli Group — home" onClick={onClick}>
      <img src="/images/emblem.webp" alt="" width={44} height={44} />
      <span className="logo-text">
        <span className="logo-name">Laadli</span>
        <span className="logo-tag">Group</span>
      </span>
    </Link>
  );
}

// The pages offered in the bar on wide screens; the full list lives in the menu.
const barLinks = ["/about/", "/projects/", "/vrindavan/", "/life-at-laadli/", "/contact/"];
const barLabels: Record<string, string> = { "/vrindavan/": "Vrindavan" };

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(0);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const items = barLinks.map((href) => ({ href, label: barLabels[href] || nav.find((n) => n.href === href)?.label || href }));
  const here = pathname.endsWith("/") ? pathname : `${pathname}/`;

  const links = (start: number, end: number) => items.slice(start,end).map(({href,label}) => (
    <Link key={href} href={href} aria-current={here.startsWith(href) ? "page" : undefined}>{label}</Link>
  ));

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

  useEffect(() => { setOpen(false); setHidden(false); }, [pathname]);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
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
    return () => { lockScroll(false); document.removeEventListener("keydown", onKey); };
  }, [open, pathname]);

  return (
    <>
      <header className={`header${scrolled ? " is-scrolled" : ""}${hidden && !open ? " is-hidden" : ""}${open ? " is-open" : ""}`}>
        <div className="header-inner">
          <nav className="header-nav" aria-label="Primary">{links(0,3)}</nav>
          <Logo onClick={() => setOpen(false)} />
          <div className="header-actions">
            <nav className="header-nav" aria-label="Visit">{links(3,5)}</nav>
            <EnquireButton className="btn btn--ink btn--small header-enquire">Enquire now <ArrowUpRight size={16} /></EnquireButton>
            <button ref={toggle} type="button" className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((o) => !o)}>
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
