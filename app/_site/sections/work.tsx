import Link from "next/link";
import type { CSSProperties } from "react";
import { HvMark, SvShield } from "../components/icons";

const d = (s: string) => ({ "--d": s }) as CSSProperties;

/** "Proof, in progress": the project cards. */
export function Work() {
  return (
    <section className="sec" id="work" aria-labelledby="work-h" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="work-top">
          <div className="sec-head" style={{ margin: 0 }}>
            <span className="eyebrow">Work</span>
            <h2 className="h2" id="work-h">
              Proof, in progress.
            </h2>
            <p className="lede">Every project starts from a real problem and ends in something people can try. Each card shows exactly how far it has come.</p>
          </div>
          <ul className="chips" aria-label="Areas we work in" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            <li className="chip">Health</li>
            <li className="chip">AI</li>
            <li className="chip">Education</li>
            <li className="chip">Agriculture</li>
          </ul>
        </div>
        <div className="cards">
          <Link className="pcard" href="/smartverify" data-cursor="view" data-r>
            <div className="band band-sv">
              <span className="bg" style={{ background: "#41533A" }}>
                <svg className="svridge" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 120C160 80 300 110 440 90S700 50 860 90S1080 120 1200 96V220H0Z" fill="#4C6043" />
                  <path d="M0 170C200 140 420 170 620 156S980 134 1200 160V220H0Z" fill="#364630" />
                </svg>
              </span>
              <span className="svchip c1" aria-hidden="true">
                <i className="ok">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </i>
                Five checks passed
              </span>
              <span className="svchip c2" aria-hidden="true">
                <i className="bell">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 10a6 6 0 0112 0c0 5 2 6 2 6H4s2-1 2-6z" />
                    <path d="M10 20a2 2 0 004 0" />
                  </svg>
                </i>
                Remind me at 2:00 pm
              </span>
              <SvShield className="svlogo" gradientId="svg-g" />
              <h3 className="n" style={{ margin: 0 }}>
                SmartVerify
              </h3>
            </div>
            <div className="pbody">
              <p>A medicine-checking app for families in Nigeria. Scan a pack; it checks it against the person who takes it, then reminds them about doses.</p>
              <span className="status" style={{ background: "var(--soft)", color: "var(--proofText)" }}>
                <span className="d" />
                Prototype built and tested. App launch in progress.
              </span>
              <span className="plink" style={{ color: "var(--proofText)" }}>
                See the project <span className="ar" aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
          <Link className="pcard" href="/harvestvalue" data-cursor="view" data-r style={d(".08s")}>
            <div className="band">
              <span className="bg" style={{ background: "#2A6B3F" }}>
                <svg className="svridge" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 120C160 80 300 110 440 90S700 50 860 90S1080 120 1200 96V220H0Z" fill="#337A4B" />
                  <path d="M0 170C200 140 420 170 620 156S980 134 1200 160V220H0Z" fill="#245C37" />
                </svg>
              </span>
              <HvMark className="svlogo" />
              <h3 className="n" style={{ margin: 0 }}>
                HarvestValue
              </h3>
            </div>
            <div className="pbody">
              <p>A web app for smallholder vegetable farmers in Osun State: keep the harvest safe in a cold room, know its grade, and sell to a verified buyer.</p>
              <span className="status" style={{ background: "var(--soft)", color: "var(--proofText)" }}>
                <span className="d" />
                Working prototype. Pilot proposed.
              </span>
              <span className="plink" style={{ color: "var(--proofText)" }}>
                See the project <span className="ar" aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
          <article className="pcard" data-r style={d(".16s")}>
            <div className="band">
              <span className="bg" style={{ background: "#1B4F8A" }} />
              <span className="m" style={{ background: "#fff" }} />
              <h3 className="n" style={{ margin: 0 }}>
                MedVerify
              </h3>
            </div>
            <div className="pbody">
              <p>Medication administration verification for nurses: reads the label, runs explainable safety rules, keeps an audit log.</p>
              <span className="status" style={{ background: "var(--bg)", color: "var(--ink)" }}>
                In integration testing.
              </span>
              <span className="plink" style={{ color: "var(--muted)" }}>
                Project page coming soon
              </span>
            </div>
          </article>
          <article className="pcard" data-r style={d(".24s")}>
            <div className="band">
              <span className="bg" style={{ background: "#1E1A16" }} />
              <span className="m" style={{ background: "#1E8C8A" }} />
              <h3 className="n" style={{ margin: 0 }}>
                MedGrid
              </h3>
            </div>
            <div className="pbody">
              <p>Links medication safety across hospitals, with checks at prescribing, dispensing and administering. It flags; it does not decide.</p>
              <span className="status" style={{ background: "var(--line)", color: "var(--ink)" }}>
                Demo prototype. Synthetic data only.
              </span>
              <span className="plink" style={{ color: "var(--muted)" }}>
                Project page coming soon
              </span>
            </div>
          </article>
        </div>
        <p className="note">More projects will be added here as they reach a working proof.</p>
      </div>
    </section>
  );
}
