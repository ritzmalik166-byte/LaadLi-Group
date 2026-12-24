"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Close } from "./Icons";
import Picture, { type ImageName } from "./Picture";
import { lockScroll } from "./Motion";

type Item = { image: ImageName; label: string };

export default function ProjectGallery({ items }: { items: Item[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const move = (offset: number) => setIndex(i => ((i ?? 0) + items.length + offset) % items.length);

  return (
    <>
      <div className="pj-gallery" data-stagger>
        {items.map((item,i) => (
          <figure className="pj-zoom" key={item.label}>
            <button type="button" aria-label={`Enlarge ${item.label}`} onClick={() => {
              setIndex(i);
              dialog.current?.showModal();
              lockScroll(true);
            }}>
              <Picture name={item.image} alt="" sizes="(min-width: 900px) 40vw, 92vw" />
            </button>
            <figcaption>{item.label}</figcaption>
          </figure>
        ))}
      </div>
      <dialog className="gallery-view" ref={dialog} data-lenis-prevent aria-label="Project gallery"
        onClose={() => { setIndex(null); lockScroll(false); }}
        onClick={e => { if (e.target === dialog.current) dialog.current?.close(); }}
        onKeyDown={e => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}>
        <button type="button" aria-label="Close gallery" onClick={() => dialog.current?.close()}><Close /></button>
        {index !== null && (
          <div>
            <Picture name={items[index].image} alt={items[index].label} priority />
            <div className="gallery-controls">
              <button type="button" aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft /></button>
              <p aria-live="polite">{index + 1} / {items.length} · {items[index].label}</p>
              <button type="button" aria-label="Next image" onClick={() => move(1)}><ArrowRight /></button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
