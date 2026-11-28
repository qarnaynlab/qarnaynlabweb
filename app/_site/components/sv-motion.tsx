"use client";

import { useEffect } from "react";
import { $, $$, clamp, motionOn, scope, watchReveals } from "../motion";

/**
 * The SmartVerify page's behaviour: the phone rises and its checks tick in,
 * then the chips float; the method story follows the scroll on desktop
 * (nearest chapter to the middle is active, the rail fills). Renders nothing.
 */
export function SvMotion() {
  useEffect(() => {
    const html = document.documentElement;
    const s = scope();
    watchReveals(s);

    /* Entrance: phone, checks, floating chips. */
    const raf = requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        html.classList.add("sv-in");
      }),
    );
    const settle = setTimeout(() => html.classList.add("settled"), 1900);
    s.add(() => {
      cancelAnimationFrame(raf);
      clearTimeout(settle);
      html.classList.remove("sv-in", "settled");
    });

    /* Story chapters. */
    const desktop = matchMedia("(min-width:1069px)");
    const chaps = $$(".chap");
    const cnav = $$("#story-nav li");
    const rail = $(".story-rail");
    const body = $("#story-body");
    let cOn = 0;
    const setChap = (i: number) => {
      if (i === cOn) return;
      cOn = i;
      chaps.forEach((c, k) => c.classList.toggle("on", k === i));
      cnav.forEach((l, k) => {
        l.classList.toggle("on", k === i);
        const b = $("button", l);
        if (k === i) b?.setAttribute("aria-current", "step");
        else b?.removeAttribute("aria-current");
      });
    };
    $("button", cnav[0])?.setAttribute("aria-current", "step");
    cnav.forEach((l, i) =>
      s.on($("button", l)!, "click", () => {
        chaps[i].scrollIntoView({ behavior: motionOn() ? "smooth" : "auto", block: "center" });
        setChap(i);
      }),
    );
    let tick = false;
    const storyScroll = () => {
      if (tick || !desktop.matches) return;
      tick = true;
      requestAnimationFrame(() => {
        tick = false;
        const mid = innerHeight * 0.5;
        let best = 0,
          bd = 1e9;
        chaps.forEach((c, i) => {
          const b = c.getBoundingClientRect();
          const d = Math.abs(b.top + b.height / 2 - mid);
          if (d < bd) {
            bd = d;
            best = i;
          }
        });
        setChap(best);
        if (body && rail) {
          const r = body.getBoundingClientRect();
          rail.style.setProperty("--cp", clamp((mid - r.top) / r.height).toFixed(3));
        }
      });
    };
    s.on(window, "scroll", storyScroll, { passive: true });
    s.on(window, "resize", storyScroll);
    storyScroll();

    return () => s.dispose();
  }, []);

  return null;
}
