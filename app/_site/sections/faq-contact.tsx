import type { ReactNode } from "react";
import { ExternalLink, GitHubIcon, LinkedInIcon, XIcon } from "../components/icons";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL, X_URL } from "../seo";
import { FAQS } from "../data";

/** Answers as shown on the page; the last one carries links. Text matches FAQS (used for structured data). */
const ANSWERS: ReactNode[] = [
  ...FAQS.slice(0, -1).map(([, a]) => a),
  <>
    Follow <ExternalLink href={X_URL}>@qarnaynlab on X</ExternalLink>, <ExternalLink href={LINKEDIN_URL}>Qarnayn Lab on LinkedIn</ExternalLink> and{" "}
    <ExternalLink href={GITHUB_URL}>qarnaynlab on GitHub</ExternalLink>, or write to{" "}
    <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
  </>,
];

/** FAQ: one answer open at a time (handled in HomeMotion). */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-h" style={{ paddingBottom: "clamp(88px,10vw,140px)" }}>
      <div className="wrap faq-grid">
        <div className="sec-head" style={{ margin: 0, alignContent: "start" }}>
          <span className="eyebrow">FAQ</span>
          <h2 className="h2" id="faq-h">
            Questions, answered.
          </h2>
        </div>
        <div className="faq">
          {FAQS.map(([q], i) => (
            <details key={q} open={i === 0}>
              <summary>
                {q}
                <span className="pm" aria-hidden="true" />
              </summary>
              <div className="ans">
                <p>{ANSWERS[i]}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** "Bring us a real problem." */
export function Contact() {
  return (
    <section className="contact dark" id="contact" data-dark aria-labelledby="con-h">
      <svg className="contact-ridge" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 60C200 20 380 70 560 40S900 0 1080 50S1320 70 1440 40V120H0Z" fill="#4A4138" />
        <path d="M0 90C240 70 480 100 720 84S1200 70 1440 90V120H0Z" fill="#1E1A16" />
      </svg>
      <div className="wrap">
        <span className="eyebrow" data-r>
          Work with us
        </span>
        <h2 className="h2" id="con-h" data-r style={{ fontSize: "clamp(44px,6vw,76px)", maxWidth: 900 }}>
          Bring us a real problem.
        </h2>
        <p className="lede" data-r>
          For hospitals, researchers, funders and partners. We will tell you honestly what a proof would take.
        </p>
        <div className="hero-ctas" data-r>
          <a className="email" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          <ExternalLink className="btn btn-ghostdark" href={X_URL}>
            Follow @qarnaynlab
          </ExternalLink>
        </div>
        <div className="socials" data-r>
          <a href={X_URL} target="_blank" rel="noopener" aria-label="Qarnayn Lab on X (opens in a new tab)">
            <XIcon />
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener" aria-label="Qarnayn Lab on LinkedIn (opens in a new tab)">
            <LinkedInIcon />
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener" aria-label="Qarnayn Lab on GitHub (opens in a new tab)">
            <GitHubIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
