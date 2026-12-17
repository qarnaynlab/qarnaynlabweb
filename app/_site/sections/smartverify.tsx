import Link from "next/link";
import type { CSSProperties } from "react";
import { CaseStory } from "./case-story";
import { ExternalLink, Q_PATH, SvShield } from "../components/icons";
import { SV_CASE, SV_CHAPTERS, SV_CHECKS } from "../data";

const d = (s: string) => ({ "--d": s }) as CSSProperties;
const SV_SITE = "https://smartverify-web.vercel.app/";

function SvHero() {
  return (
    <section style={{ padding: "8px 0 0" }} aria-labelledby="sv-h">
      <div className="wrap">
        <div className="sv-hero" data-dark>
          <svg className="sv-hero-ridge" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 120C160 80 300 110 440 90S700 50 860 90S1080 120 1200 96V220H0Z" fill="#4C6043" />
            <path d="M0 170C200 140 420 170 620 156S980 134 1200 160V220H0Z" fill="#364630" />
          </svg>
          <div className="sv-grid">
            <div className="sv-copy">
              <nav className="crumb" aria-label="Breadcrumb">
                <Link href="/#work">Work</Link> / SmartVerify
              </nav>
              <div className="sv-mark">
                <i>
                  <SvShield />
                </i>
                SmartVerify
              </div>
              <h1 className="h1" id="sv-h">
                Check a medicine against the person taking it.
              </h1>
              <p className="sv-lede">A medicine-checking app for families in Nigeria. Scan a pack; it checks the pack against that person’s list, then reminds them about doses.</p>
              <span className="sv-status">Prototype built and tested. App launch in progress.</span>
              <div className="hero-ctas">
                <ExternalLink className="btn btn-amber" href={SV_SITE}>
                  Visit SmartVerify ↗
                </ExternalLink>
                <Link className="btn btn-ghostgreen" href="/#contact">
                  Work with us
                </Link>
              </div>
            </div>
            <div className="sv-stage">
              <svg className="sv-ring" viewBox="0 0 256 256" aria-hidden="true">
                <path d={Q_PATH} fill="#4C6043" />
              </svg>
              <div className="phone" role="img" aria-label="SmartVerify result screen: No problems found in the checks we ran, for Baby Ada, Amoxicillin 125 mg/5 mL. Five checks passed.">
                <div className="screen" aria-hidden="true">
                  <div className="rhead">
                    <div className="sbar">
                      <span>9:41</span>
                      <i />
                      <span>100%</span>
                    </div>
                    <span className="who">
                      <em>BA</em>For Baby Ada
                    </span>
                    <div className="verdict">
                      <span className="ok">
                        <svg width="18" height="18" viewBox="0 0 24 24">
                          <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#116B3A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <div>
                        <h4>No problems found in the checks we ran</h4>
                        <small>Amoxicillin 125 mg/5 mL</small>
                        <span>Matches Baby Ada’s list.</span>
                      </div>
                    </div>
                  </div>
                  <span className="lab">What we checked</span>
                  <div className="checks" id="checks">
                    {SV_CHECKS.map(([t, c]) => (
                      <div key={t} className="ck">
                        <span className="c">
                          <svg width="11" height="11" viewBox="0 0 24 24">
                            <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#116B3A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        <div>
                          <b>
                            {t}
                            <em>Passed</em>
                          </b>
                          <span>{c}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <span className="remind">Remind me at 2:00 pm</span>
                </div>
              </div>
              <div aria-hidden="true">
                <span className="float f1">Strength 125 mg/5 mL</span>
                <span className="float f2">Registered with NAFDAC</span>
                <span className="float f3">Expiry 03/2027</span>
              </div>
            </div>
          </div>
        </div>
        <div className="svfacts">
          <div className="svfact" data-r>
            <i aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 6.5l1.5 1.5 3-3M4 13.5l1.5 1.5 3-3" />
                <path d="M11.5 7h8.5M11.5 14h8.5M4 19.5h16" />
              </svg>
            </i>
            <div>
              <b>11 checks on every scan</b>
              <span>In plain words, not medical jargon</span>
            </div>
          </div>
          <div className="svfact" data-r style={d(".08s")}>
            <i aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12.5 7.5a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0Z" />
                <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.3a3.5 3.5 0 010 6.4M18 14.4c2.1.7 3.5 2.6 3.5 5.6" />
              </svg>
            </i>
            <div>
              <b>One app for the whole family</b>
              <span>Up to 10 people, each with their own list</span>
            </div>
          </div>
          <div className="svfact" data-r style={d(".16s")}>
            <i aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 7h3l2-3h6l2 3h3v12H4z" />
                <path d="M15.5 13a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0ZM3 3l18 18" />
              </svg>
            </i>
            <div>
              <b>We never save the photo</b>
              <span>Read in memory, then dropped</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItHelps() {
  const cards = [
    ["01", "Scan the pack", "Point your camera at the label and choose who it’s for. No typing long medicine names."],
    ["02", "See a clear answer", "It checks the medicine against that person’s list and says, in plain words, what to do next."],
    ["03", "Never miss a dose", "Add it to their medicines and get a reminder for every dose, for everyone you look after."],
  ];
  return (
    <section className="sec" aria-labelledby="sv-how">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">How it helps</span>
          <h2 className="h2" id="sv-how">
            Scan. Check. Remind.
          </h2>
        </div>
        <div className="trio">
          {cards.map(([n, t, x], i) => (
            <div key={n} className="tcard" data-r style={i ? d(i === 1 ? ".08s" : ".16s") : undefined}>
              <span className="n">{n}</span>
              <b>{t}</b>
              <span>{x}</span>
            </div>
          ))}
        </div>
        <p className="safe-note" data-r>
          SmartVerify flags risks and explains why. People make the decisions. It is a research prototype, not a medical device.
        </p>
      </div>
    </section>
  );
}

/** "From research to Ẹ̀rí": the method as a scroll story (sticky step list, one chapter per step). */
function Story() {
  return (
    <section className="sec" aria-labelledby="sv-where">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Where it is on our method</span>
          <h2 className="h2" id="sv-where">
            From research to Ẹ̀rí.
          </h2>
          <p className="lede">How SmartVerify went through each step of our method, and where it is now.</p>
        </div>
        <div className="story">
          <div className="story-nav">
            <div className="story-rail" aria-hidden="true">
              <i />
            </div>
            <ol id="story-nav" aria-label="Steps">
              {SV_CHAPTERS.map((c, i) => (
                <li key={c.k} className={[c.next ? "nx" : "", i === 0 ? "on" : ""].filter(Boolean).join(" ") || undefined} data-c={i}>
                  <button type="button" aria-controls={`chap-${i}`}>
                    <span className="cn" aria-hidden="true">
                      {c.next ? "→" : c.k}
                    </span>
                    <span className="ct">{c.title}</span>
                    <small>{c.status}</small>
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div className="story-body" id="story-body">
            {SV_CHAPTERS.map((c, i) => (
              <article key={c.k} id={`chap-${i}`} className={["chap", c.next ? "nx" : "", i === 0 ? "on" : ""].filter(Boolean).join(" ")} data-c={i} aria-labelledby={`chap-h-${i}`}>
                <span className="chap-k">
                  {c.k} · {c.title}
                  <em>{c.status}</em>
                </span>
                <h3 id={`chap-h-${i}`}>{c.heading}</h3>
                <p>{c.body}</p>
                <ul>
                  {c.items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                {c.link &&
                  (c.link.external ? (
                    <ExternalLink className="src" href={c.link.href}>
                      {c.link.label}
                    </ExternalLink>
                  ) : (
                    <Link className="src" href={c.link.href}>
                      {c.link.label}
                    </Link>
                  ))}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function NextProject() {
  return (
    <section style={{ paddingBottom: "clamp(88px,10vw,140px)" }} aria-label="Next project">
      <div className="wrap">
        <Link className="next" href="/#work" data-cursor="view">
          <div>
            <span className="mono" style={{ fontSize: 13, color: "#CFDDF0" }}>
              Next project
            </span>
            <b>MedVerify</b>
            <span style={{ color: "#E5ECF5" }}>Medication administration verification for nurses. Page coming soon.</span>
          </div>
          <span className="go" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </section>
  );
}

export function SmartVerifyPage() {
  return (
    <div className="sv">
      <SvHero />
      <HowItHelps />
      <CaseStory study={SV_CASE} id="sv-case" />
      <Story />
      <NextProject />
    </div>
  );
}
