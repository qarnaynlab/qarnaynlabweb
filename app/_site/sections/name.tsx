import type { CSSProperties } from "react";

const d = (s: string) => ({ "--d": s }) as CSSProperties;

/** Words of the statement as spans, so scroll can light them one by one. */
function Words({ text, accent }: { text: string; accent?: boolean }) {
  return (
    <span className={accent ? "w acc" : "w"}>
      {text.split(/(\s+)/).map((t, i) => (/\s+/.test(t) ? t : <span key={i} className={accent ? "wd acc" : "wd"}>{t}</span>))}
    </span>
  );
}

/** The dark band under the hero: three facts, the name statement, and what each word means. */
export function NameSection() {
  return (
    <section className="dark" data-dark aria-label="The name" style={{ padding: "40px 0 96px" }}>
      <div className="wrap">
        <div className="facts">
          <div className="fact" data-r>
            <i aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="M15.2 15.2L20.5 20.5" />
                <path d="M8 10.5a2.5 2.5 0 012.5-2.5" />
              </svg>
            </i>
            <div>
              <b>Research first</b>
              <span>Every project starts from evidence.</span>
            </div>
          </div>
          <div className="fact" data-r style={d(".08s")}>
            <i aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M9 3.5h6M10 3.5v5.8L4.6 18.4A1.7 1.7 0 006.1 21h11.8a1.7 1.7 0 001.5-2.6L14 9.3V3.5" />
                <path d="M7.2 14.5h9.6" />
              </svg>
            </i>
            <div>
              <b>Working proofs</b>
              <span>Prototypes people can try, with honest status.</span>
            </div>
          </div>
          <div className="fact" data-r style={d(".16s")}>
            <i aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 3a6 6 0 00-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0012 3z" />
                <path d="M9.4 18.5h5.2M10.4 21h3.2" />
              </svg>
            </i>
            <div>
              <b>Explainable by design</b>
              <span>Every result shows its reasons. People make the call.</span>
            </div>
          </div>
        </div>
        <p className="statement" id="statement">
          <Words text="Our name is our method. We take the means and turn it into" /> <Words text="proof you can see." accent />
        </p>
        <div className="names">
          <div className="name" data-r>
            <span className="eyebrow">Arabic</span>
            <span className="w" lang="ar-Latn">Qarnayn</span>
            <p>Two horns, two eras. From the founder’s name: a man created to make a big impact.</p>
          </div>
          <div className="name" data-r style={d(".08s")}>
            <span className="eyebrow">Arabic</span>
            <span className="w" lang="ar-Latn">Sabab</span>
            <p>The means. Knowledge, research and engineering, followed as a way.</p>
          </div>
          <div className="name" data-r style={d(".16s")}>
            <span className="eyebrow">Yoruba</span>
            <span className="w" lang="yo">Ẹ̀rí</span>
            <p>Proof. Evidence, testimony, data: systems that work and results we can show.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
