import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ExternalLink } from "../components/icons";
import type { Cta, Project, Shot } from "../projects/types";
import { CaseStory } from "./case-story";
import { MethodStory } from "./method-story";

const d = (s: string) => ({ "--d": s }) as CSSProperties;
const delay = (i: number) => (i ? d(`${Math.min(i, 3) * 0.08}s`) : undefined);

function Button({ cta }: { cta: Cta }) {
  const cls = cta.kind === "primary" ? "btn btn-amber" : "btn btn-ghostgreen";
  return cta.external ? (
    <ExternalLink className={cls} href={cta.href}>
      {cta.label}
    </ExternalLink>
  ) : (
    <Link className={cls} href={cta.href}>
      {cta.label}
    </Link>
  );
}

function AccessButton({ cta }: { cta: Cta }) {
  const cls = cta.kind === "primary" ? "btn btn-ink" : "btn btn-line";
  return cta.external ? (
    <ExternalLink className={cls} href={cta.href}>
      {cta.label}
    </ExternalLink>
  ) : cta.href.startsWith("mailto:") ? (
    <a className={cls} href={cta.href}>
      {cta.label}
    </a>
  ) : (
    <Link className={cls} href={cta.href}>
      {cta.label}
    </Link>
  );
}

function Hero({ p }: { p: Project }) {
  return (
    <section style={{ padding: "8px 0 0" }} aria-labelledby={`${p.slug}-h`}>
      <div className="wrap">
        <div className="sv-hero" data-dark style={{ background: p.theme.hero }}>
          <svg className="sv-hero-ridge" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 120C160 80 300 110 440 90S700 50 860 90S1080 120 1200 96V220H0Z" fill={p.theme.ridgeA} />
            <path d="M0 170C200 140 420 170 620 156S980 134 1200 160V220H0Z" fill={p.theme.ridgeB} />
          </svg>
          <div className="sv-grid">
            <div className="sv-copy">
              <nav className="crumb" aria-label="Breadcrumb">
                <Link href="/#work">Work</Link> / {p.name}
              </nav>
              <div className="sv-mark">
                <i>{p.mark}</i>
                {p.name}
              </div>
              <h1 className="h1" id={`${p.slug}-h`}>
                {p.hero.h1}
              </h1>
              <p className="sv-lede">{p.hero.lede}</p>
              <span className="sv-status">{p.hero.status}</span>
              <div className="hero-ctas">
                {p.hero.ctas.map((c) => (
                  <Button key={c.label} cta={c} />
                ))}
              </div>
            </div>
            {p.hero.stage}
          </div>
        </div>
        <div className="svfacts">
          {p.facts.map((f, i) => (
            <div key={f.title} className="svfact" data-r style={delay(i)}>
              <i aria-hidden="true">{f.icon}</i>
              <div>
                <b>{f.title}</b>
                <span>{f.text}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItHelps({ p }: { p: Project }) {
  const id = `${p.slug}-how`;
  return (
    <section className="sec" aria-labelledby={id}>
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">How it helps</span>
          <h2 className="h2" id={id}>
            {p.how.heading}
          </h2>
          {p.how.lede && <p className="lede">{p.how.lede}</p>}
        </div>
        <div className="trio">
          {p.how.cards.map(([n, t, x], i) => (
            <div key={n} className="tcard" data-r style={delay(i)}>
              <span className="n">{n}</span>
              <b>{t}</b>
              <span>{x}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ShotFigure({ s, i }: { s: Shot; i: number }) {
  return (
    <figure className={`shot k-${s.kind}`} data-r style={delay(i)}>
      <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(max-width: 760px) 80vw, 320px" className={s.framed ? "framed" : undefined} />
      <figcaption>{s.caption}</figcaption>
    </figure>
  );
}

function TheApp({ p }: { p: Project }) {
  const id = `${p.slug}-app`;
  return (
    <section className="sec" aria-labelledby={id} style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">The app</span>
          <h2 className="h2" id={id}>
            {p.app.heading}
          </h2>
          <p className="lede">{p.app.lede}</p>
        </div>
        {p.app.groups.map((g, gi) => (
          <div key={gi} className="shot-group">
            {g.title && <h3 className="shot-title">{g.title}</h3>}
            <div className="hv-shots">
              {g.shots.map((s, i) => (
                <ShotFigure key={s.src} s={s} i={i} />
              ))}
            </div>
          </div>
        ))}
        {p.app.roles && (
          <ul className="hv-roles" aria-label="Who uses it">
            {p.app.roles.map(([r, t]) => (
              <li key={r} data-r>
                <b>{r}</b>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function TryIt({ p }: { p: Project }) {
  const a = p.access;
  const id = `${p.slug}-try`;
  return (
    <section className="sec" aria-labelledby={id} style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="hv-live" data-r>
          <div className="hv-live-copy">
            <span className="eyebrow">{a.eyebrow}</span>
            <h2 className="h2" id={id}>
              {a.heading}
            </h2>
            <p className="lede">{a.text}</p>
            <div className="hero-ctas">
              {a.stores?.playStore && (
                <ExternalLink className="btn btn-ink" href={a.stores.playStore}>
                  Get it on Google Play ↗
                </ExternalLink>
              )}
              {a.stores?.appStore && (
                <ExternalLink className="btn btn-ink" href={a.stores.appStore}>
                  Download on the App Store ↗
                </ExternalLink>
              )}
              {a.ctas.map((c) => (
                <AccessButton key={c.label} cta={c} />
              ))}
            </div>
          </div>
          {a.image && (
            <Image
              className={a.image.portrait ? "hv-live-img is-portrait" : "hv-live-img"}
              src={a.image.src}
              alt={a.image.alt}
              width={a.image.width}
              height={a.image.height}
              sizes={a.image.portrait ? "240px" : "(max-width: 760px) 90vw, 520px"}
            />
          )}
        </div>
      </div>
    </section>
  );
}

function HonestStatus({ p }: { p: Project }) {
  const id = `${p.slug}-status`;
  return (
    <section className="sec" aria-labelledby={id} style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Honest status</span>
          <h2 className="h2" id={id}>
            What is built, what is not, what is next.
          </h2>
        </div>
        <div className="trio">
          {p.status.columns.map((c, i) => (
            <div key={c.label} className="tcard" data-r style={delay(i)}>
              <span className="n">{c.label}</span>
              <b>{c.title}</b>
              <ul className="hv-list">
                {c.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="safe-note" data-r>
          {p.status.note}
        </p>
      </div>
    </section>
  );
}

function NextProject({ p }: { p: Project }) {
  return (
    <section style={{ paddingBottom: "clamp(88px,10vw,140px)" }} aria-label="Next project">
      <div className="wrap">
        <Link className="next" href={p.next.href} data-cursor="view" style={{ background: p.theme.next, "--nx": p.theme.next } as CSSProperties}>
          <div>
            <span className="mono" style={{ fontSize: 13, color: "#E6ECDD" }}>
              Next project
            </span>
            <b>{p.next.name}</b>
            <span style={{ color: "#F4F1EA" }}>{p.next.text}</span>
          </div>
          <span className="go" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </section>
  );
}

/** The locked order of a project page. Every project uses it; only the content changes. */
export function ProjectPage({ project: p }: { project: Project }) {
  return (
    <div className="sv hv">
      <Hero p={p} />
      <CaseStory study={p.problem} id={`${p.slug}-case`} />
      <HowItHelps p={p} />
      <TheApp p={p} />
      <TryIt p={p} />
      <HonestStatus p={p} />
      <MethodStory chapters={p.chapters} project={p.name} id={`${p.slug}-where`} />
      <NextProject p={p} />
    </div>
  );
}
