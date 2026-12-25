"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Close } from "./Icons";
import { lockScroll } from "./Motion";
import Picture, { type ImageName } from "./Picture";

export type Slide = { name: string; slug: string; image: ImageName; summary: string; place: string };

export default function Hero({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const film = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const total = slides.length + 1;
  const project = slides[index - 1];

  function playFilm() {
    film.current?.showModal();
    lockScroll(true);
    video.current?.play().catch(() => {});
  }

  return (
    <>
      <section className={`hero${project ? " hero--project" : ""}`} id="opening" aria-label="Laadli Group" aria-roledescription="carousel">
        <div className="hero-landscape">
          <picture>
            <source media="(max-width: 760px)" srcSet="/brand/shri-radha-hero-828.webp" width={828} height={1200} />
            <source media="(max-width: 1050px)" srcSet="/brand/shri-radha-hero-1280.webp" width={1280} height={960} />
            <img src="/brand/shri-radha-hero-1920.webp" alt="Shri Radha Rani Ji seated on the ghat beside the Yamuna at sunset, among roses and lotuses" width={1920} height={1080} fetchPriority="high" />
          </picture>
          {project && <Picture key={project.slug} priority name={project.image} alt={project.name + " — artist’s impression"} className="hero-property" />}
        </div>
        <div className="hero-petals" aria-hidden="true"><i/><i/><i/><i/><i/></div>
        <div className="hero-inner" aria-live="polite" aria-atomic="true">
          <div className="hero-copy" key={index}>
            <p className="blessing" lang={project ? "en" : "hi"}>{project ? project.place : "श्री राधे"}</p>
            <h1>{project ? "Laadli" : "Where Dreams"} <em>{project ? project.name.replace("Laadli ", "") : "Come Home"}</em></h1>
            <p className="hero-intro">{project?.summary ?? "Inspired by the grace of Shri Radha Rani Ji, we build homes and communities in Vrindavan and Khatu Shyam Ji."}</p>
            <div className="hero-links">
              {project ?
                <Link className="btn btn--ink" href={`/projects/${project.slug}/`}>View project <ArrowRight /></Link> :
                <a className="btn btn--ink" href="#projects">Explore projects <ArrowRight /></a>}
              <button type="button" className="hero-play" onClick={playFilm}>
                <span><svg viewBox="0 0 18 18" width="16" height="16" aria-hidden><path fill="currentColor" d="M5 2.5 16 9 5 15.5Z"/></svg></span>
                Watch film
              </button>
            </div>
          </div>
        </div>
        <div className="hero-controls">
          <button aria-label="Previous slide" onClick={() => setIndex((index + total - 1) % total)}><ArrowLeft size={20}/></button>
          <button aria-label="Next slide" onClick={() => setIndex((index + 1) % total)}><ArrowRight size={20}/></button>
          <span>0{index + 1}</span><i><b style={{width: (index + 1) * 100 / total + "%"}} /></i>0{total}
        </div>
        <a className="hero-scroll" href="#projects" aria-label="Scroll down to our projects"><span>Scroll to explore</span><ArrowRight /></a>
        {project && <span className="frame-note">Artist&rsquo;s impression</span>}
      </section>
      <dialog className="hero-film" ref={film} aria-label="Shri Radha Krishna in the kadamba grove" data-lenis-prevent
        onClose={() => { video.current?.pause(); lockScroll(false); }}
        onClick={e => { if (e.target === film.current) film.current?.close(); }}>
        <button type="button" aria-label="Close film" onClick={() => film.current?.close()}><Close /></button>
        <video ref={video} src="/video/radha-krishna-1080.mp4" poster="/video/radha-krishna-poster-1280.webp" preload="none" muted playsInline controls loop />
      </dialog>
    </>
  );
}
