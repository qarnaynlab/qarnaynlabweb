import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ExternalLink, LinkedInIcon, XIcon } from "../components/icons";
import { BELIEFS, PARTNER_TYPES, TEAM } from "../data";

const d = (s: string) => ({ "--d": s }) as CSSProperties;

/** "What we believe". */
export function Beliefs() {
  return (
    <section className="sec dark" data-dark aria-labelledby="bel-h">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">What we believe</span>
          <h2 className="h2" id="bel-h">
            Evidence before features.
          </h2>
        </div>
        <ul className="beliefs" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {BELIEFS.map((b, i) => (
            <li key={b} className="belief" data-r style={i ? d(`${+(i * 0.06).toFixed(2)}s`) : undefined}>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** "The people building it". Photos are greyscale at rest and colour on hover. */
export function Team() {
  return (
    <section className="sec" id="team" aria-labelledby="team-h">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Team</span>
          <h2 className="h2" id="team-h">
            The people building it.
          </h2>
          <p className="lede">The founder posts; the team builds with him.</p>
        </div>
        <ul className="team" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {TEAM.map((p, i) => (
            <li key={p.name} className="person" data-r style={d(`${(i * 0.08).toFixed(2)}s`)}>
              <div className="ph">
                <Image src={p.img} alt={p.name} width={640} height={800} sizes="(max-width: 760px) 50vw, (max-width: 1068px) 33vw, 240px" />
              </div>
              <div>
                <b>{p.name}</b>
                <span>{p.role}</span>
                <div className="soc">
                  <a href={p.linkedin} target="_blank" rel="noopener" aria-label={`${p.name} on LinkedIn (opens in a new tab)`}>
                    <LinkedInIcon />
                  </a>
                  {p.x && (
                    <a href={p.x} target="_blank" rel="noopener" aria-label={`${p.name} on X (opens in a new tab)`}>
                      <XIcon />
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Partners and the call for more. */
export function Partners() {
  return (
    <section id="partners" aria-labelledby="par-h" style={{ paddingBottom: "clamp(88px,10vw,140px)" }}>
      <div className="wrap">
        <div className="partners" data-r>
          <div className="sec-head" style={{ margin: 0 }}>
            <span className="eyebrow">Partners</span>
            <h2 className="h2" id="par-h" style={{ fontSize: "clamp(34px,3.6vw,46px)" }}>
              Who we work with.
            </h2>
          </div>
          <div className="plogos">
            <ExternalLink className="plogo" href="https://www.ragih.org/">
              <Image src="/partners/ragih.png" alt="" width={173} height={200} style={{ height: 48, width: "auto" }} />
              <span>
                <b>RAGIH</b>
                <small>Rare Gem Innovation Hub</small>
              </span>
            </ExternalLink>
            <ExternalLink className="plogo" href="https://dataquotient.ng/">
              <Image src="/partners/dataquotient.png" alt="" width={166} height={200} style={{ height: 48, width: "auto" }} />
              <span>
                <b>Data Quotient</b>
                <small>dataquotient.ng</small>
              </span>
            </ExternalLink>
            <Link className="plogo plogo-open" href="/#contact" data-to="contact">
              <span className="plus" aria-hidden="true" />
              <span>
                <b>Your organisation</b>
                <small>Become a partner</small>
              </span>
            </Link>
          </div>
          <div className="p-top">
            <div className="sec-head" style={{ margin: 0 }}>
              <h3 className="h3p">Looking for more partners.</h3>
              <p className="lede">A working proof needs real settings to be tested in. If one of these is you, let’s talk.</p>
            </div>
            <Link className="btn btn-ink" href="/#contact" data-to="contact">
              Become a partner
            </Link>
          </div>
          <ul className="ptypes" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {PARTNER_TYPES.map(([t, s]) => (
              <li key={t} className="ptype">
                <b>{t}</b>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
