"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SplitQ } from "./icons";

const LINKS: ReadonlyArray<readonly [id: string, label: string]> = [
  ["method", "Method"],
  ["work", "Work"],
  ["team", "Team"],
  ["partners", "Partners"],
  ["faq", "FAQ"],
];

/** Sticky header with the section links, and the full-screen menu sheet on tablets and phones. */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className="hdr" id="top">
        <div className="wrap">
          <Link className="brand" href="/" aria-label="Qarnayn Lab home" onClick={close}>
            <SplitQ />
            <span>
              Qarnayn<span> Lab</span>
            </span>
          </Link>
          <nav className="nav" aria-label="Main">
            {LINKS.map(([id, label]) => (
              <Link key={id} href={`/#${id}`} data-to={id}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="hdr-actions">
            <Link className="btn btn-ink btn-sm" href="/#contact" data-to="contact">
              Work with us
            </Link>
            <button
              ref={btn}
              className="menu-btn"
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="msheet"
              onClick={() => setOpen((o) => !o)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 8h16M4 16h16" stroke="#1E1A16" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <nav className={open ? "msheet open" : "msheet"} id="msheet" aria-label="Menu" inert={!open}>
        {LINKS.map(([id, label]) => (
          <Link key={id} href={`/#${id}`} data-to={id} onClick={close}>
            {label}
          </Link>
        ))}
        <Link href="/#contact" data-to="contact" onClick={close}>
          Work with us
        </Link>
      </nav>
    </>
  );
}
