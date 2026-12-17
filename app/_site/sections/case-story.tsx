import type { CSSProperties } from "react";
import { ExternalLink } from "../components/icons";
import type { CaseStudy } from "../data";

const d = (s: string) => ({ "--d": s }) as CSSProperties;

/** "The problem, up close": a short story told in the second person, so the reader stands inside the problem. */
export function CaseStory({ study, id }: { study: CaseStudy; id: string }) {
  return (
    <section className="sec" aria-labelledby={id}>
      <div className="wrap">
        <div className="case" data-r>
          <div className="case-head">
            <span className="eyebrow">{study.eyebrow}</span>
            <h2 className="h2" id={id}>
              {study.heading}
            </h2>
          </div>
          <div className="case-body">
            <div className="case-story">
              {study.scene.map((p, i) => (
                <p key={i} className={i === study.scene.length - 1 ? "case-turn" : undefined}>
                  {p}
                </p>
              ))}
              <p className="case-note">{study.note}</p>
            </div>
            <div className="case-facts">
              {study.facts.map(([big, text], i) => (
                <div key={big} className="case-fact" data-r style={i ? d(`${i * 0.08}s`) : undefined}>
                  <b>{big}</b>
                  <span>{text}</span>
                </div>
              ))}
              {study.source && (
                <p className="case-src">
                  Source:{" "}
                  {study.source.href ? <ExternalLink href={study.source.href}>{study.source.label} ↗</ExternalLink> : study.source.label}
                </p>
              )}
            </div>
          </div>
          <p className="case-close">{study.close}</p>
        </div>
      </div>
    </section>
  );
}
