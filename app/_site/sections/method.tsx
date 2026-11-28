import type { ReactNode } from "react";
import { Q_PATH } from "../components/icons";
import { STEPS } from "../data";

/* The four drawn steps (Plan, Design, Build, Test & share). Research and Identify are canvases. */
const S = { fill: "none", stroke: "#1E1A16", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const DRAWINGS: Record<number, ReactNode> = {
  2: (
    <>
      <g {...S}>
        <path className="march" d="M96 400C160 400 150 300 220 300S280 200 340 200S390 120 430 120" />
        <rect x="76" y="380" width="40" height="40" rx="10" fill="#FBF8F3" />
        <rect x="200" y="280" width="40" height="40" rx="10" fill="#FBF8F3" />
        <rect x="320" y="180" width="40" height="40" rx="10" fill="#FBF8F3" />
        <path d="M88 400h16M212 300h16M332 200h16" />
      </g>
      <circle className="ping" cx="430" cy="120" r="16" fill="#1E8C8A" />
    </>
  ),
  3: (
    <>
      <g {...S}>
        <rect x="176" y="70" width="168" height="340" rx="28" fill="#FBF8F3" />
        <path d="M236 92h48" />
        <rect x="198" y="120" width="124" height="72" rx="12" />
        <path d="M198 214h124M198 236h90M198 258h108" />
        <rect x="198" y="350" width="124" height="36" rx="18" fill="#1E1A16" />
        <path d="M380 150h70M380 180h50M380 210h60M70 300h70M90 330h50" stroke="#AE9A80" />
      </g>
      <circle className="ping" cx="260" cy="156" r="10" fill="#1E8C8A" />
      <path className="sweepv" d="M190 112h140" stroke="#1E8C8A" strokeWidth="2" opacity=".6" />
    </>
  ),
  4: (
    <g stroke="#1E1A16" strokeWidth="2" strokeLinejoin="round">
      <path d="M260 300L340 340L260 380L180 340Z" fill="#FBF8F3" />
      <path d="M180 340V380L260 420V380Z" fill="#D9CFC1" />
      <path d="M340 340V380L260 420V380Z" fill="#AE9A80" />
      <path d="M260 220L340 260L260 300L180 260Z" fill="#FBF8F3" />
      <path d="M180 260V300L260 340V300Z" fill="#D9CFC1" />
      <path d="M340 260V300L260 340V300Z" fill="#AE9A80" />
      <g className="dropin">
        <path d="M260 140L340 180L260 220L180 180Z" fill="#1E8C8A" />
        <path d="M180 180V220L260 260V220Z" fill="#D9CFC1" />
        <path d="M340 180V220L260 260V220Z" fill="#AE9A80" />
      </g>
    </g>
  ),
  5: (
    <>
      <g transform="translate(167.2 177.2) scale(.8)">
        <path d={Q_PATH} fill="#1E1A16" />
        <circle className="landin" cx="200.85" cy="200.85" r="26" fill="#1E8C8A" />
      </g>
      <path d="M96 440h328" stroke="#D9CFC1" strokeWidth="2" />
      <circle cx="150" cy="440" r="6" fill="#1E1A16" />
      <circle cx="260" cy="440" r="6" fill="#1E1A16" />
      <circle cx="370" cy="440" r="6" fill="#1E8C8A" />
      <text x="260" y="128" textAnchor="middle" fontFamily="Inter Tight, Inter, sans-serif" fontWeight="800" fontSize="40" fill="#1E1A16">
        Ẹ̀rí
      </text>
    </>
  ),
};

/** One step's drawing. `uid` keeps the dot-grid pattern id unique on the page. */
function StepVis({ i, uid }: { i: number; uid: string }) {
  if (i < 2) return <canvas className="vis cv-step" data-kind={i ? "identify" : "research"} aria-hidden="true" style={{ width: "100%", height: "100%" }} />;
  const pid = `dg-${uid}`;
  return (
    <svg className="vis" viewBox="0 0 520 520" aria-hidden="true">
      <defs>
        <pattern id={pid} width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="13" cy="13" r="1.3" fill="#D9CFC1" />
        </pattern>
      </defs>
      <rect width="520" height="520" fill={`url(#${pid})`} />
      {DRAWINGS[i]}
    </svg>
  );
}

/** "Six steps from research to Ẹ̀rí": pinned on desktop, the drawing on the right swaps per step. */
export function Method() {
  return (
    <section className="sec" id="method" aria-labelledby="method-h">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">How we work</span>
          <h2 className="h2" id="method-h">
            Six steps from research to Ẹ̀rí.
          </h2>
          <p className="lede">Every project walks the same path. Nothing ships on a guess.</p>
        </div>
        <div className="method-grid">
          <ol className="steps" id="steps">
            {STEPS.map(([t, d], i) => (
              <li key={t} className={i === 0 ? "step on" : "step"} data-i={i}>
                <button className="step-head" type="button" aria-controls="stage-box">
                  <span className="num" aria-hidden="true">{`0${i + 1}`}</span>
                  <span className="step-title">{t}</span>
                </button>
                <p>{d}</p>
                <span className="bar">
                  <i />
                </span>
                <div className="inline-vis" aria-hidden="true">
                  <StepVis i={i} uid={`in-${i}`} />
                </div>
              </li>
            ))}
          </ol>
          <div className="stage-col">
            <div className="stage">
              <div className="stage-box" data-cursor="vis" role="img" aria-label="Drawing for step 1: Research" id="stage-box">
                <span className="stage-cap" id="stage-cap" aria-hidden="true">
                  01 / 06 · Research
                </span>
                {STEPS.map(([t], i) => (
                  <div key={t} className={i === 0 ? "layer is-on" : "layer"} data-layer={i} style={{ position: "absolute", inset: 0 }}>
                    <StepVis i={i} uid={`st-${i}`} />
                  </div>
                ))}
              </div>
              <div className="stage-bars" id="stage-bars" aria-hidden="true">
                {STEPS.map(([t], i) => (
                  <i key={t} className={i === 0 ? "done" : undefined} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
