"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Chevron, Check } from "./Icons";

type Props = {
  label: string;
  name?: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  invalid?: boolean;
  /** Visually hide the label (it stays available to screen readers). */
  hideLabel?: boolean;
  tone?: "light" | "dark";
};

/** Custom dropdown (listbox pattern) used instead of the native <select>. */
export default function Select({ label, name, options, value, onChange, placeholder = "Select", required, invalid, hideLabel, tone = "light" }: Props) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  useEffect(() => {
    if (open) list.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const openList = () => {
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(true);
  };
  const choose = (v: string) => {
    onChange(v);
    setOpen(false);
    button.current?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); setOpen(false); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(options.length - 1, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === "Home") { e.preventDefault(); setActive(0); }
    else if (e.key === "End") { e.preventDefault(); setActive(options.length - 1); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(options[active]); }
    else if (e.key === "Tab") setOpen(false);
  };

  return (
    <div className={`select select--${tone}${open ? " is-open" : ""}${invalid ? " is-invalid" : ""}`} ref={wrap}>
      <span className={hideLabel ? "sr-only" : "field-label"} id={`${id}-label`}>
        {label}{required && !hideLabel ? <span aria-hidden> *</span> : null}
      </span>
      <button
        ref={button}
        type="button"
        className="select-button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-required={required}
        aria-invalid={invalid || undefined}
        aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
      >
        <span id={`${id}-value`} className={value ? "" : "select-placeholder"}>{value || placeholder}</span>
        <Chevron />
      </button>
      {open && (
        <ul className="select-list" role="listbox" id={`${id}-list`} aria-labelledby={`${id}-label`} ref={list} data-lenis-prevent>
          {options.map((o, i) => (
            <li
              key={o}
              id={`${id}-opt-${i}`}
              data-index={i}
              role="option"
              aria-selected={o === value}
              className={`select-option${i === active ? " is-active" : ""}`}
              onPointerEnter={() => setActive(i)}
              onClick={() => choose(o)}
            >
              <span>{o}</span>
              {o === value && <Check size={15} />}
            </li>
          ))}
        </ul>
      )}
      {name && <input type="hidden" name={name} value={value} />}
    </div>
  );
}
