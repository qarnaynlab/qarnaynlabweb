"use client";

import { useEffect } from "react";
import { $, clamp, motionOn, reducedMotion, scope } from "../motion";

/**
 * Motion shared by every page: the scroll-progress bar, the frosted header,
 * the footer wordmark rising, the custom cursor and the load sequence.
 * Renders the progress bar and the cursor; everything else is behaviour.
 */
export function SiteMotion() {
  useEffect(() => {
    const html = document.documentElement;
    const s = scope();
    const rm = reducedMotion();
    const fine = matchMedia("(hover:hover) and (pointer:fine)");

    /* ── Scroll: progress, header, wordmark ── */
    const hdr = $(".hdr");
    const prog = $(".progress");
    let tick = false;
    const onScroll = () => {
      if (tick) return;
      tick = true;
      requestAnimationFrame(() => {
        tick = false;
        const y = scrollY;
        const vh = innerHeight;
        const max = Math.max(1, document.documentElement.scrollHeight - vh);
        prog?.style.setProperty("--sp", clamp(y / max).toFixed(4));
        hdr?.classList.toggle("scrolled", y > 8);
        const wm = $("#wordmark");
        if (wm) {
          const wr = wm.getBoundingClientRect();
          wm.style.setProperty("--wp", motionOn() ? clamp((vh - wr.top) / (wr.height * 1.4)).toFixed(3) : "1");
        }
      });
    };
    s.on(window, "scroll", onScroll, { passive: true });
    s.on(window, "resize", onScroll);

    /* ── Cursor: dot + lagging ring; link, view, drawing and dark states ── */
    const cur = $(".cur");
    const ring = $(".cur-ring");
    const dot = $(".cur-dot");
    const lab = $(".cur-label");
    let mx = -100,
      my = -100,
      rx = -100,
      ry = -100,
      raf = 0;
    const cursorOn = () => fine.matches && motionOn();
    const loop = () => {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      if (ring) ring.style.transform = `translate(${rx}px,${ry}px)`;
      if (lab) {
        lab.style.left = rx + "px";
        lab.style.top = ry + "px";
      }
      raf = requestAnimationFrame(loop);
    };
    s.on<PointerEvent>(
      window,
      "pointermove",
      (e) => {
        if (!cursorOn() || !cur || !dot) return;
        mx = e.clientX;
        my = e.clientY;
        dot.style.left = mx + "px";
        dot.style.top = my + "px";
        const t = e.target instanceof Element ? e.target : null;
        const view = !!t?.closest('[data-cursor="view"]');
        cur.classList.toggle("view", view);
        cur.classList.toggle("link", !view && !!t?.closest("a,button,summary"));
        cur.classList.toggle("vis", !!t?.closest('[data-cursor="vis"]'));
        cur.classList.toggle("dark", !!t?.closest("[data-dark]"));
        cur.classList.remove("hide");
      },
      { passive: true },
    );
    s.on(document, "pointerleave", () => cur?.classList.add("hide"));
    const applyCursor = () => {
      const on = cursorOn();
      html.classList.toggle("has-cursor", on);
      cancelAnimationFrame(raf);
      if (on) loop();
    };
    s.add(() => {
      cancelAnimationFrame(raf);
      html.classList.remove("has-cursor");
    });

    /* ── Motion state ── */
    const applyMotion = () => {
      html.classList.toggle("motion", motionOn());
      if (!motionOn()) document.querySelectorAll("[data-r]").forEach((e) => e.classList.add("in"));
      applyCursor();
      onScroll();
    };
    s.on(rm, "change", applyMotion);
    s.on(fine, "change", applyCursor);
    applyMotion();

    /* ── Load sequence: ridges rise, headline lines lift from their mask ── */
    let cancelled = false;
    const boot = () =>
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (cancelled) return;
          html.classList.add("loaded");
          onScroll();
        }),
      );
    (document.fonts ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 900))]) : Promise.resolve()).then(boot);
    s.add(() => {
      cancelled = true;
    });

    return () => s.dispose();
  }, []);

  return null;
}

/** The thin teal bar that fills as you scroll. */
export function ScrollProgress() {
  return (
    <div className="progress" aria-hidden="true">
      <i />
    </div>
  );
}

/** Custom cursor (shown only with a mouse and motion on). */
export function Cursor() {
  return (
    <div className="cur" aria-hidden="true">
      <i className="cur-ring" />
      <i className="cur-dot" />
      <span className="cur-label">View</span>
    </div>
  );
}
