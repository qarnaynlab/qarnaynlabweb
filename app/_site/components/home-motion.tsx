"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { $, $$, clamp, motionOn, scope, scrollToId, watchReveals } from "../motion";
import { STEPS } from "../data";

/**
 * The landing page's behaviour, ported from the prototype: reveals, hero
 * parallax, the statement lighting word by word, the six steps pinned on
 * desktop with the drawing swapping, the active section in the nav, card
 * spotlight and the one-at-a-time FAQ. Renders nothing.
 */
export function HomeMotion() {
  const router = useRouter();

  useEffect(() => {
    // Old prototype links (#smartverify) now have their own page.
    if (location.hash === "#smartverify") {
      router.replace("/smartverify");
      return;
    }
    const s = scope();
    s.on(window, "hashchange", () => {
      if (location.hash === "#smartverify") router.replace("/smartverify");
    });
    watchReveals(s);
    const desktop = matchMedia("(min-width:1069px)");

    /* ── Method steps ── */
    const stepEls = $$("#steps .step");
    const stage = $("#stage-box");
    const cap = $("#stage-cap");
    const layers = $$(".layer", stage ?? document);
    const barEls = $$("#stage-bars i");
    let active = 0;
    const setStep = (i: number) => {
      if (i === active) return;
      active = i;
      stepEls.forEach((el, k) => {
        el.classList.toggle("on", k === i);
        const b = $("button", el);
        if (k === i) b?.setAttribute("aria-current", "step");
        else b?.removeAttribute("aria-current");
      });
      layers.forEach((l, k) => l.classList.toggle("is-on", k === i));
      barEls.forEach((b, k) => b.classList.toggle("done", k <= i));
      if (cap) cap.textContent = `0${i + 1} / 06 · ${STEPS[i][0]}`;
      stage?.setAttribute("aria-label", `Drawing for step ${i + 1}: ${STEPS[i][0]}`);
    };
    $("button", stepEls[0])?.setAttribute("aria-current", "step");
    stepEls.forEach((el, i) =>
      s.on($("button", el)!, "click", () => {
        if (desktop.matches) el.scrollIntoView({ behavior: motionOn() ? "smooth" : "auto", block: "center" });
        setStep(i);
      }),
    );

    /* ── Scroll loop: hero layers, statement words, active step ── */
    const hero = $(".hero");
    const lys = $$<SVGGElement>(".hero-land .ly");
    const stmt = $("#statement");
    const words = $$(".wd", stmt ?? document);
    const method = $("#method");
    let tick = false;
    const onScroll = () => {
      if (tick) return;
      tick = true;
      requestAnimationFrame(() => {
        tick = false;
        const y = scrollY;
        const vh = innerHeight;
        const on = motionOn();
        const hh = hero?.offsetHeight ?? 0;
        lys.forEach((l) => (l.style.transform = on && y < hh ? `translateY(${(-y * +(l.dataset.depth ?? 0)).toFixed(1)}px)` : ""));
        if (stmt) {
          const r = stmt.getBoundingClientRect();
          const p = on ? clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35)) : 1;
          const n = Math.round(p * words.length * 1.1);
          words.forEach((w, i) => w.classList.toggle("lit", i < n));
        }
        if (desktop.matches && method && stepEls.length) {
          const mid = vh * 0.5;
          let best = 0,
            bd = 1e9;
          stepEls.forEach((el, i) => {
            const b = el.getBoundingClientRect();
            const d = Math.abs(b.top + b.height / 2 - mid);
            if (d < bd) {
              bd = d;
              best = i;
            }
          });
          const sec = method.getBoundingClientRect();
          if (sec.top < vh && sec.bottom > 0) setStep(best);
          const b = stepEls[best].getBoundingClientRect();
          stepEls[best].style.setProperty("--sp2", clamp((mid - b.top) / b.height).toFixed(3));
        }
      });
    };
    s.on(window, "scroll", onScroll, { passive: true });
    s.on(window, "resize", onScroll);
    onScroll();

    /* ── Active section in the nav ── */
    const navLinks = $$(".nav a");
    const secIO = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) navLinks.forEach((a) => a.toggleAttribute("aria-current", a.dataset.to === e.target.id));
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ["method", "work", "team", "partners", "faq"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) secIO.observe(el);
    });
    s.add(() => {
      secIO.disconnect();
      navLinks.forEach((a) => a.removeAttribute("aria-current"));
    });

    /* ── In-page links scroll smoothly ── */
    $$<HTMLAnchorElement>("a[data-to]").forEach((a) =>
      s.on<MouseEvent>(a, "click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        const id = a.dataset.to!;
        if (!document.getElementById(id)) return;
        e.preventDefault();
        scrollToId(id);
        history.replaceState(history.state, "", `#${id}`);
      }),
    );

    /* ── Card spotlight ── */
    $$(".pcard").forEach((c) =>
      s.on<PointerEvent>(c, "pointermove", (e) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--mx", `${e.clientX - r.left}px`);
        c.style.setProperty("--my", `${e.clientY - r.top}px`);
      }),
    );

    /* ── FAQ: one answer open at a time, with a height ease ── */
    const closeFaq = (o: HTMLDetailsElement) => {
      const b = $(".ans", o);
      if (!motionOn() || !b) {
        o.open = false;
        return;
      }
      b.animate([{ height: b.offsetHeight + "px", opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 320, easing: "cubic-bezier(.65,0,.35,1)" }).onfinish = () => {
        o.open = false;
      };
    };
    $$<HTMLDetailsElement>(".faq details").forEach((d) => {
      const sum = $("summary", d);
      const body = $(".ans", d);
      if (!sum || !body) return;
      s.on(sum, "click", (e) => {
        e.preventDefault();
        if (!d.open) $$<HTMLDetailsElement>(".faq details[open]").forEach((o) => o !== d && closeFaq(o));
        if (!motionOn()) {
          d.open = !d.open;
          return;
        }
        if (d.open) closeFaq(d);
        else {
          d.open = true;
          const h = body.offsetHeight;
          body.animate([{ height: "0px", opacity: 0 }, { height: h + "px", opacity: 1 }], { duration: 420, easing: "cubic-bezier(.22,1,.36,1)" });
        }
      });
    });

    /* Arriving from another page with a #section: land on it. */
    const target = location.hash.slice(1);
    if (target && document.getElementById(target)) setTimeout(() => scrollToId(target), 60);

    return () => s.dispose();
  }, [router]);

  return null;
}
