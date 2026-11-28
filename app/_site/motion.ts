/**
 * Whether the site animates. Motion always runs unless the visitor's device
 * asks for reduced motion. The state lives on <html> as the `motion` class,
 * set before first paint by EARLY_MOTION_SCRIPT in the root layout.
 */
export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)");
export const motionOn = () => !reducedMotion().matches;

/** Runs before first paint so nothing jumps on load. */
export const EARLY_MOTION_SCRIPT = `(function(h){if(!matchMedia("(prefers-reduced-motion: reduce)").matches)h.classList.add("motion")})(document.documentElement)`;

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
export const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

/** Tracks listeners, observers and frames so an effect can undo everything it set up. */
export function scope() {
  const undo: Array<() => void> = [];
  return {
    on<E extends Event>(t: EventTarget, type: string, fn: (e: E) => void, opts?: AddEventListenerOptions) {
      t.addEventListener(type, fn as EventListener, opts);
      undo.push(() => t.removeEventListener(type, fn as EventListener, opts));
    },
    add(fn: () => void) {
      undo.push(fn);
    },
    dispose() {
      undo.splice(0).reverse().forEach((f) => f());
    },
  };
}

/** Fades [data-r] elements up as they enter the view (only while motion is on; CSS shows them otherwise). */
export function watchReveals(s: ReturnType<typeof scope>) {
  if (!motionOn()) {
    $$("[data-r]").forEach((e) => e.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
  );
  $$("[data-r]:not(.in)").forEach((el) => io.observe(el));
  s.add(() => io.disconnect());
}

/** Scroll to a section the way the prototype does: smooth unless reduced motion. */
export function scrollToId(id: string, block: ScrollLogicalPosition = "start") {
  document.getElementById(id)?.scrollIntoView({ behavior: motionOn() ? "smooth" : "auto", block });
}
