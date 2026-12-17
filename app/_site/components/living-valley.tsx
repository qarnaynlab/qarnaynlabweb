"use client";

import { useEffect } from "react";
import { Q_PATH } from "./icons";

/*
 * Living Valley: the generative hero (noise ridges far to near, a meandering
 * river with flowing particles, mist, swaying grass, the proof dot at the
 * river's source) and the Research and Identify step drawings.
 * Seeded, so the valley is the same on every visit. Ported unchanged from the
 * prototype; it stops for reduced motion and when off screen.
 */

type Noise = { n1: (x: number) => number; n2: (x: number, y: number) => number; fbm: (x: number, o?: number) => number; r: () => number };
type Ctx = CanvasRenderingContext2D;

const TAU = Math.PI * 2;
const ease = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);

function rng(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function noise(seed: number): Noise {
  const r = rng(seed);
  const P = new Float32Array(1024);
  for (let i = 0; i < 1024; i++) P[i] = r();
  const f = (t: number) => t * t * (3 - 2 * t);
  const h = (i: number, j: number) => P[(((i * 374761393) ^ (j * 668265263)) >>> 0) & 1023];
  const n1 = (x: number) => {
    const i = Math.floor(x),
      u = f(x - i);
    return P[i & 1023] * (1 - u) + P[(i + 1) & 1023] * u;
  };
  const n2 = (x: number, y: number) => {
    const i = Math.floor(x),
      j = Math.floor(y),
      u = f(x - i),
      v = f(y - j);
    const a = h(i, j),
      b = h(i + 1, j),
      c = h(i, j + 1),
      d = h(i + 1, j + 1);
    return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
  };
  const fbm = (x: number, o = 5) => {
    let s = 0,
      a = 0.5,
      fr = 1,
      n = 0;
    for (let k = 0; k < o; k++) {
      s += a * n1(x * fr + k * 17.3);
      n += a;
      a *= 0.5;
      fr *= 2.03;
    }
    return s / n;
  };
  return { n1, n2, fbm, r };
}

function rr(g: Ctx, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

export function LivingValley() {
  useEffect(() => {
    const html = document.documentElement;
    const rmq = matchMedia("(prefers-reduced-motion: reduce)");
    const still = () => rmq.matches || html.classList.contains("paused");
    const cleanup: Array<() => void> = [];

    /* ───────────── Hero: Living Valley ───────────── */
    const hero = document.querySelector<HTMLElement>(".hero");
    const cv = document.querySelector<HTMLCanvasElement>(".hero-canvas");
    const ctx = cv?.getContext("2d");
    if (hero && cv && ctx) {
      html.classList.add("cv");
      cleanup.push(() => html.classList.remove("cv"));
      const N = noise(7);
      let W = 0,
        H = 0,
        dpr = 1,
        mx = 0,
        visible = true;
      let groups: Array<{ c: HTMLCanvasElement; depth: number }> = [];
      let skyC: HTMLCanvasElement | null = null;
      let parts: Array<{ v: number; s: number; sp: number; ph: number }> = [];
      let blades: Array<{ x: number; y: number; h: number; c: string; ph: number }> = [];
      const born = performance.now();
      const DEPTH = [0, 0.04, 0.08, 0.14, 0.22, 0.3];
      const RIDGES = [
        { base: 0.55, amp: 0.045, fr: 1.6, col: "#E7DDCE", dip: 0.008 },
        { base: 0.6, amp: 0.04, fr: 2.1, col: "#D9CBB6", dip: 0.02 },
        { base: 0.67, amp: 0.04, fr: 2.7, col: "#C3B198", dip: 0.04 },
        { base: 0.75, amp: 0.035, fr: 3.4, col: "#9D8970", dip: 0.06 },
        { base: 0.84, amp: 0.03, fr: 4.2, col: "#5E5244", dip: 0.08 },
      ];
      const river = (v: number) => {
        const ys = H * 0.585,
          y = ys + (H - ys) * Math.pow(v, 1.2);
        const x = W * 0.68 + W * 0.13 * Math.sin(v * 3.6 + 0.3) * v - W * 0.05 * v + W * 0.05 * (N.n1(v * 3 + 10) - 0.5) * v;
        return { x, y, w: W * (0.003 + 0.11 * Math.pow(v, 1.9)) };
      };
      const riverXAtY = (y: number) => {
        let lo = 0,
          hi = 1;
        for (let k = 0; k < 18; k++) {
          const m = (lo + hi) / 2;
          if (river(m).y < y) lo = m;
          else hi = m;
        }
        return river((lo + hi) / 2);
      };
      const mk = (): [HTMLCanvasElement, Ctx] => {
        const c = document.createElement("canvas");
        c.width = W * dpr;
        c.height = H * dpr;
        const g = c.getContext("2d")!;
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        return [c, g];
      };
      const shade = (hex: string, a: number) => {
        const n = parseInt(hex.slice(1), 16);
        let r = n >> 16,
          g = (n >> 8) & 255,
          b = n & 255;
        const f = a < 0 ? 0 : 255,
          t = Math.abs(a);
        r = Math.round(r + (f - r) * t);
        g = Math.round(g + (f - g) * t);
        b = Math.round(b + (f - b) * t);
        return `rgb(${r},${g},${b})`;
      };
      const edge = (side: number, from = 0) => {
        const pts: Array<[number, number]> = [];
        for (let v = from; v <= 1.0001; v += 0.01) {
          const p = river(v);
          pts.push([p.x + (side * p.w) / 2, p.y]);
        }
        return pts;
      };
      const drawRiver = (g: Ctx) => {
        const L = edge(-1),
          R = edge(1).reverse();
        g.beginPath();
        g.moveTo(...L[0]);
        L.forEach((p) => g.lineTo(...p));
        R.forEach((p) => g.lineTo(...p));
        g.closePath();
        const rg = g.createLinearGradient(0, H * 0.45, 0, H);
        rg.addColorStop(0, "#5FBFB9");
        rg.addColorStop(0.35, "#1E8C8A");
        rg.addColorStop(1, "#14625F");
        g.fillStyle = rg;
        g.fill();
        /* centre sheen */
        g.beginPath();
        for (let v = 0; v <= 1; v += 0.01) {
          const p = river(v);
          if (v) g.lineTo(p.x - p.w * 0.12, p.y);
          else g.moveTo(p.x - p.w * 0.12, p.y);
        }
        for (let v = 1; v >= 0; v -= 0.01) {
          const p = river(v);
          g.lineTo(p.x + p.w * 0.18, p.y);
        }
        g.closePath();
        g.fillStyle = "rgba(159,227,222,.22)";
        g.fill();
        /* banks: sand lip */
        ([[-1, "rgba(201,184,159,.9)"], [1, "rgba(201,184,159,.7)"]] as const).forEach(([sd, col]) => {
          g.beginPath();
          edge(sd, 0.25).forEach((p, k) => (k ? g.lineTo(...p) : g.moveTo(...p)));
          g.lineWidth = 2.2;
          g.strokeStyle = col;
          g.stroke();
        });
        /* fade into the dark section below */
        const fd = g.createLinearGradient(0, H - 90, 0, H);
        fd.addColorStop(0, "rgba(30,26,22,0)");
        fd.addColorStop(1, "rgba(30,26,22,1)");
        g.fillStyle = fd;
        g.fillRect(0, H - 90, W, 90);
      };

      const build = () => {
        const r = hero.getBoundingClientRect();
        W = Math.max(320, Math.round(r.width));
        H = Math.max(480, Math.round(r.height));
        dpr = Math.min(1.5, devicePixelRatio || 1);
        cv.width = W * dpr;
        cv.height = H * dpr;
        /* sky */
        const [sc, sg] = mk();
        skyC = sc;
        const sky = sg.createLinearGradient(0, 0, 0, H * 0.6);
        sky.addColorStop(0, "#EEE4D5");
        sky.addColorStop(1, "#F7EFE3");
        sg.fillStyle = sky;
        sg.fillRect(0, 0, W, H);
        const s0 = river(0),
          glow = sg.createRadialGradient(s0.x, s0.y - 20, 0, s0.x, s0.y - 20, W * 0.42);
        glow.addColorStop(0, "rgba(253,242,218,1)");
        glow.addColorStop(0.35, "rgba(250,236,210,.45)");
        glow.addColorStop(1, "rgba(250,236,210,0)");
        sg.fillStyle = glow;
        sg.fillRect(0, 0, W, H);
        /* ridges */
        groups = RIDGES.map((L, i) => {
          const [c, g] = mk(),
            by = H * L.base;
          g.beginPath();
          g.moveTo(-10, H + 10);
          for (let x = -10; x <= W + 10; x += 4) {
            const rx = riverXAtY(by).x,
              d = (x - rx) / (W * 0.12);
            const y = by + H * L.amp * (N.fbm((x / W) * L.fr + i * 31.7) - 0.5) * 2 + H * L.dip * Math.exp(-d * d);
            g.lineTo(x, y);
          }
          g.lineTo(W + 10, H + 10);
          g.closePath();
          const lg = g.createLinearGradient(0, by - H * L.amp, 0, H);
          lg.addColorStop(0, L.col);
          lg.addColorStop(1, i < 4 ? shade(L.col, -0.08) : "#2E2822");
          g.fillStyle = lg;
          g.fill();
          if (i === 4) drawRiver(g);
          return { c, depth: DEPTH[i + 1] };
        });
        /* particles + blades */
        const pr = rng(11);
        parts = Array.from({ length: Math.round(W / 4) }, () => ({ v: pr(), s: pr() * 1.7 - 0.85, sp: 0.6 + pr() * 0.8, ph: pr() * TAU }));
        blades = [];
        for (let k = 0; k < W / 1.3; k++) {
          const x = pr() * W,
            yb = H * (0.885 + Math.pow(pr(), 0.7) * 0.115);
          const rv = riverXAtY(yb);
          if (Math.abs(x - rv.x) < rv.w / 2 + 10) continue;
          blades.push({
            x,
            y: yb,
            h: 4 + pr() * 11 * ((yb / H - 0.86) / 0.14 + 0.3),
            c: pr() < 0.5 ? "rgba(106,96,74,.75)" : "rgba(84,78,58,.8)",
            ph: pr() * TAU,
          });
        }
      };

      const mist = (t: number, yy: number, a: number, dir: number) => {
        for (let k = 0; k < 3; k++) {
          const x = ((((t * 6 * dir + k * W * 0.45) % (W * 1.4)) + W * 1.4) % (W * 1.4)) - W * 0.2,
            y = H * (yy + k * 0.012);
          const g = ctx.createRadialGradient(x, y, 0, x, y, W * 0.28);
          g.addColorStop(0, `rgba(247,240,228,${a})`);
          g.addColorStop(1, "rgba(247,240,228,0)");
          ctx.save();
          ctx.translate(x, y);
          ctx.scale(1, 0.16);
          ctx.translate(-x, -y);
          ctx.fillStyle = g;
          ctx.fillRect(x - W * 0.3, y - W * 0.3, W * 0.6, W * 0.6);
          ctx.restore();
        }
      };
      const proofDot = (t: number, oy: number, ox: number) => {
        const s = river(0),
          m = still(),
          arrive = m ? 1 : ease((t - 0.9) / 0.9);
        const r = Math.max(7, W / 110),
          x = s.x + ox + (m ? 0 : Math.sin(t * 0.6) * 6),
          y = s.y - r * 1.6 + oy + (m ? 0 : Math.cos(t * 0.5) * 4) - (1 - arrive) * 70;
        if (!m) {
          const k = (t % 3.2) / 3.2;
          ctx.beginPath();
          ctx.arc(x, y, r * (1 + k * 2.2), 0, TAU);
          ctx.strokeStyle = `rgba(30,140,138,${0.5 * (1 - k)})`;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        ctx.globalAlpha = arrive;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, TAU);
        ctx.fillStyle = "#1E8C8A";
        ctx.fill();
        ctx.globalAlpha = 1;
      };
      const water = (t: number, oy: number, ox: number) => {
        ctx.save();
        ctx.translate(ox, oy);
        ctx.lineCap = "round";
        const m = still();
        for (const p of parts) {
          if (!m) {
            p.v += 0.0009 * p.sp * (0.4 + 2.4 * p.v);
            p.s += (N.n2(p.v * 6, t * 0.3 + p.ph) - 0.5) * 0.02;
            p.s = Math.max(-0.9, Math.min(0.9, p.s));
            if (p.v > 1) {
              p.v = Math.random() * 0.08;
              p.s = Math.random() * 1.7 - 0.85;
            }
          }
          const a = river(p.v),
            b = river(Math.max(0, p.v - 0.02 * (0.4 + p.v)));
          const x1 = a.x + (p.s * a.w) / 2,
            y1 = a.y,
            x0 = b.x + (p.s * b.w) / 2,
            y0 = b.y;
          const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 3 + p.ph));
          ctx.strokeStyle = `rgba(${p.s > 0.25 ? "236,250,248" : "159,227,222"},${(0.1 + 0.38 * p.v) * tw})`;
          ctx.lineWidth = 0.4 + 1.5 * p.v;
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y1);
          ctx.stroke();
        }
        ctx.restore();
      };
      const grass = (t: number, oy: number, ox: number) => {
        ctx.save();
        ctx.translate(ox, oy);
        ctx.lineCap = "round";
        const m = still();
        for (const b of blades) {
          const wind = m ? 0 : Math.sin(t * 1.3 - b.x * 0.012) * 0.5 + (N.n2(b.x * 0.01, t * 0.4) - 0.5) * 0.6;
          const tipx = b.x + wind * b.h * 0.7,
            tipy = b.y - b.h;
          ctx.strokeStyle = b.c;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(b.x, b.y);
          ctx.quadraticCurveTo(b.x + wind * b.h * 0.2, b.y - b.h * 0.55, tipx, tipy);
          ctx.stroke();
        }
        ctx.restore();
      };

      const frame = (now: number) => {
        const t = (now - born) / 1000,
          sy = scrollY,
          moving = !still();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        if (skyC) ctx.drawImage(skyC, 0, 0, W, H);
        const off = (g: { depth: number }, i: number) => {
          const rise = moving ? (1 - ease((t - 0.1 - i * 0.09) / 1.1)) * 90 : 0;
          return (sy < H ? -sy * g.depth : 0) + rise;
        };
        const dx = (g: { depth: number }) => mx * g.depth * 18;
        groups.forEach((g, i) => {
          ctx.drawImage(g.c, dx(g), off(g, i), W, H);
          if (i === 0) mist(t, 0.43, 0.26, 1);
          if (i === 1) {
            proofDot(t, off(g, i), dx(g));
            mist(t, 0.5, 0.2, -0.7);
          }
          if (i === 4) {
            water(t, off(g, i), dx(g));
            grass(t, off(g, i), dx(g));
          }
        });
      };

      let raf = 0;
      const loop = (now: number) => {
        frame(now);
        raf = !still() && visible ? requestAnimationFrame(loop) : 0;
      };
      const kick = () => {
        if (!raf) raf = requestAnimationFrame(loop);
      };
      build();
      kick();
      const ro = new ResizeObserver(() => {
        build();
        frame(performance.now());
        kick();
      });
      ro.observe(hero);
      const vio = new IntersectionObserver((es) => {
        visible = es[0].isIntersecting;
        if (visible) kick();
      });
      vio.observe(hero);
      const onScroll = () => {
        if (still()) frame(performance.now());
      };
      addEventListener("scroll", onScroll, { passive: true });
      const onMove = (e: PointerEvent) => {
        const r = hero.getBoundingClientRect();
        mx = (e.clientX - r.left) / r.width - 0.5;
      };
      hero.addEventListener("pointermove", onMove);
      const mo = new MutationObserver(kick);
      mo.observe(html, { attributes: true, attributeFilter: ["class"] });
      const onRm = () => {
        frame(performance.now());
        kick();
      };
      rmq.addEventListener("change", onRm);
      cleanup.push(() => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        vio.disconnect();
        mo.disconnect();
        removeEventListener("scroll", onScroll);
        hero.removeEventListener("pointermove", onMove);
        rmq.removeEventListener("change", onRm);
      });
    }

    /* ───────────── Step drawings: Research + Identify ───────────── */
    type State = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- per-drawing scratch state
    type Kind = { init(S: State): void; draw(g: Ctx, S: State, t: number, dt: number, m: boolean): void };
    const QP = new Path2D(Q_PATH);
    const gridC = document.createElement("canvas");
    gridC.width = gridC.height = 520;
    {
      const g = gridC.getContext("2d")!;
      g.fillStyle = "#FBF8F3";
      g.fillRect(0, 0, 520, 520);
      g.fillStyle = "#D9CFC1";
      for (let x = 13; x < 520; x += 26)
        for (let y = 13; y < 520; y += 26) {
          g.beginPath();
          g.arc(x, y, 1.3, 0, TAU);
          g.fill();
        }
    }

    const KINDS: Record<string, Kind> = {
      research: {
        init(S) {
          const r = rng(21);
          S.pts = Array.from({ length: 110 }, () => {
            let x: number, y: number;
            do {
              x = 40 + r() * 440;
              y = 70 + r() * 410;
            } while (x > 318 && y < 330);
            return { x, y, ph: r() * TAU, cd: 0, flash: 0 };
          });
          S.ev = [];
          S.lines = 0;
          S.fill = 0;
          S.n = noise(21);
        },
        draw(g, S, t, dt, m) {
          g.drawImage(gridC, 0, 0);
          /* notebook */
          g.save();
          g.fillStyle = "#FFFFFF";
          g.strokeStyle = "#1E1A16";
          g.lineWidth = 2;
          rr(g, 330, 84, 138, 196, 14);
          g.fill();
          g.stroke();
          g.font = '500 12px "DM Mono", monospace';
          g.fillStyle = "#62594F";
          g.fillText("evidence", 346, 110);
          for (let k = 0; k < 7; k++) {
            const full = k < S.lines ? 1 : k === S.lines ? S.fill : 0;
            g.strokeStyle = "#E3D8C8";
            g.beginPath();
            g.moveTo(346, 134 + k * 20);
            g.lineTo(452, 134 + k * 20);
            g.stroke();
            if (full > 0) {
              g.strokeStyle = "#1E1A16";
              g.beginPath();
              g.moveTo(346, 134 + k * 20);
              g.lineTo(346 + 106 * full * (k % 3 === 2 ? 0.6 : 1), 134 + k * 20);
              g.stroke();
            }
          }
          g.restore();
          /* lens */
          const lx = 180 + 120 * Math.sin(t * 0.33),
            ly = 290 + 150 * Math.sin(t * 0.51 + 1),
            lr = 62;
          for (const p of S.pts) {
            if (!m) {
              p.x += (S.n.n2(p.x * 0.01, t * 0.15 + p.ph) - 0.5) * 0.5;
              p.y += (S.n.n2(p.y * 0.01 + 9, t * 0.15) - 0.5) * 0.5;
            }
            p.cd = Math.max(0, p.cd - dt);
            p.flash = Math.max(0, p.flash - dt);
            const d = Math.hypot(p.x - lx, p.y - ly);
            if (!m && d < lr && p.cd === 0 && S.ev.length < 6) {
              p.cd = 7;
              p.flash = 1.2;
              S.ev.push({ x: p.x, y: p.y, k: 0 });
            }
            g.beginPath();
            g.arc(p.x, p.y, d < lr ? 4 : 3, 0, TAU);
            g.fillStyle = d < lr ? "#1E1A16" : "rgba(30,26,22,.35)";
            g.fill();
            if (p.flash > 0) {
              g.beginPath();
              g.arc(p.x, p.y, 6 + (1.2 - p.flash) * 14, 0, TAU);
              g.strokeStyle = `rgba(30,140,138,${p.flash / 1.2})`;
              g.lineWidth = 2;
              g.stroke();
            }
          }
          /* evidence travelling to the notebook */
          S.ev = S.ev.filter((e: { x: number; y: number; k: number }) => {
            e.k += dt / 1.3;
            const k = ease(e.k),
              tx = 346,
              ty = 134 + S.lines * 20;
            const cx = (e.x + tx) / 2,
              cy = Math.min(e.y, ty) - 80;
            const x = (1 - k) * (1 - k) * e.x + 2 * (1 - k) * k * cx + k * k * tx,
              y = (1 - k) * (1 - k) * e.y + 2 * (1 - k) * k * cy + k * k * ty;
            g.beginPath();
            g.arc(x, y, 5, 0, TAU);
            g.fillStyle = "#1E8C8A";
            g.fill();
            if (e.k >= 1) {
              S.fill += 0.5;
              if (S.fill >= 1) {
                S.fill = 0;
                S.lines++;
                if (S.lines >= 7) S.lines = 0;
              }
              return false;
            }
            return true;
          });
          g.save();
          g.beginPath();
          g.arc(lx, ly, lr, 0, TAU);
          g.fillStyle = "rgba(30,140,138,.06)";
          g.fill();
          g.lineWidth = 2;
          g.strokeStyle = "#1E1A16";
          g.stroke();
          g.lineWidth = 1.5;
          [
            [0, -1],
            [0, 1],
            [-1, 0],
            [1, 0],
          ].forEach(([a, b]) => {
            g.beginPath();
            g.moveTo(lx + a * (lr - 8), ly + b * (lr - 8));
            g.lineTo(lx + a * (lr + 8), ly + b * (lr + 8));
            g.stroke();
          });
          g.restore();
        },
      },
      identify: {
        init(S) {
          const r = rng(33);
          S.p = Array.from({ length: 300 }, () => ({ x: r() * 520, y: r() * 520, px: 0, py: 0 }));
          S.n = noise(33);
          S.age = 0;
          S.fresh = true;
        },
        draw(g, S, t, dt, m) {
          const G = { x: 290, y: 250 },
            RAD = 96;
          if (S.fresh) {
            g.drawImage(gridC, 0, 0);
            S.fresh = false;
          }
          g.globalAlpha = 0.1;
          g.drawImage(gridC, 0, 0);
          g.globalAlpha = 1;
          S.age += dt;
          for (const p of S.p) {
            p.px = p.x;
            p.py = p.y;
            if (!m) {
              const a = (S.n.n2(p.x * 0.006, p.y * 0.006 + t * 0.05) - 0.5) * TAU * 1.2;
              let vx = Math.cos(a) * 0.7 + 0.9,
                vy = Math.sin(a) * 0.7;
              const dx = p.x - G.x,
                dy = p.y - G.y,
                d = Math.hypot(dx, dy) || 1;
              if (d < RAD + 40) {
                const f = Math.pow(1 - Math.max(0, d - RAD * 0.55) / (RAD * 0.45 + 40), 2) * 2.6;
                vx += (dx / d) * f;
                vy += (dy / d) * f;
                vx += (-dy / d) * f * 0.4;
                vy += (dx / d) * f * 0.4;
              }
              p.x += vx;
              p.y += vy;
              if (p.x > 530 || p.y < -10 || p.y > 530 || Math.hypot(p.x - G.x, p.y - G.y) < RAD * 0.5) {
                p.x = -10 - Math.random() * 30;
                p.y = Math.random() * 520;
                p.px = p.x;
                p.py = p.y;
              }
            }
            const near = Math.hypot(p.x - G.x, p.y - G.y) < RAD + 30;
            g.strokeStyle = near ? "rgba(30,26,22,.85)" : "rgba(140,123,102,.9)";
            g.lineWidth = near ? 1.8 : 1.4;
            g.beginPath();
            g.moveTo(p.px, p.py);
            g.lineTo(p.x, p.y);
            g.stroke();
          }
          /* the ring settles around the gap */
          const k = m ? 1 : ease((S.age - 0.4) / 1.4),
            s = 0.78;
          g.save();
          g.translate(G.x - 116 * s, G.y - 116 * s);
          g.scale(s, s);
          g.globalAlpha = k;
          g.fillStyle = "#1E1A16";
          g.fill(QP);
          g.beginPath();
          g.arc(200.85, 200.85, 26 * (m ? 1 : 1 + 0.12 * Math.sin(t * 2.4)), 0, TAU);
          g.fillStyle = "#1E8C8A";
          g.fill();
          g.restore();
          g.globalAlpha = 1;
          /* label */
          if (k > 0.6) {
            g.globalAlpha = (k - 0.6) / 0.4;
            g.fillStyle = "#FBF8F3";
            g.strokeStyle = "#1E1A16";
            g.lineWidth = 2;
            rr(g, 330, 404, 116, 40, 20);
            g.fill();
            g.stroke();
            g.font = '500 14px "DM Mono", monospace';
            g.fillStyle = "#1E1A16";
            g.textAlign = "center";
            g.fillText("the gap", 388, 429);
            g.textAlign = "start";
            g.setLineDash([4, 6]);
            g.beginPath();
            g.moveTo(352, 330);
            g.lineTo(380, 404);
            g.stroke();
            g.setLineDash([]);
            g.globalAlpha = 1;
          }
        },
      },
    };

    type Item = { c: HTMLCanvasElement; g: Ctx; kind: Kind; S: State; vis: boolean; was: boolean; t0: number; last: number };
    let sraf = 0;
    const observers: IntersectionObserver[] = [];
    const items: Item[] = [];
    const tick = () => {
      if (!sraf) sraf = requestAnimationFrame(stepLoop);
    };
    document.querySelectorAll<HTMLCanvasElement>("canvas.cv-step").forEach((c) => {
      const kind = KINDS[c.dataset.kind ?? ""];
      const g = c.getContext("2d");
      if (!kind || !g) return;
      const dpr = Math.min(1.5, devicePixelRatio || 1);
      c.width = 520 * dpr;
      c.height = 520 * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const it: Item = { c, g, kind, S: {}, vis: false, was: false, t0: performance.now(), last: performance.now() };
      kind.init(it.S);
      const io = new IntersectionObserver((es) => {
        it.vis = es[0].isIntersecting;
        tick();
      });
      io.observe(c);
      observers.push(io);
      items.push(it);
    });
    const isOn = (it: Item) => {
      const l = it.c.closest(".layer");
      return it.vis && (!l || l.classList.contains("is-on"));
    };
    function stepLoop(now: number) {
      let any = false;
      for (const it of items) {
        const on = isOn(it);
        if (on && !it.was) {
          it.kind.init(it.S);
          it.t0 = now;
          it.last = now;
        }
        it.was = on;
        if (!on) continue;
        any = true;
        const dt = Math.min(0.05, (now - it.last) / 1000);
        it.last = now;
        it.kind.draw(it.g, it.S, (now - it.t0) / 1000, still() ? 0 : dt, still());
      }
      sraf = any && !still() ? requestAnimationFrame(stepLoop) : 0;
    }
    const mo1 = new MutationObserver(tick);
    mo1.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["class"] });
    const mo2 = new MutationObserver(tick);
    mo2.observe(html, { attributes: true, attributeFilter: ["class"] });
    tick();
    cleanup.push(() => {
      cancelAnimationFrame(sraf);
      observers.forEach((o) => o.disconnect());
      mo1.disconnect();
      mo2.disconnect();
    });

    return () => cleanup.forEach((f) => f());
  }, []);

  return null;
}
