import Image from "next/image";
import Link from "next/link";
import { CaseStory } from "./case-story";
import { MethodStory } from "./method-story";
import type { CSSProperties } from "react";
import { HV_CASE, HV_CHAPTERS } from "../data";
import { ExternalLink, HvMark } from "../components/icons";
import { HV_APP_URL, HV_SITE_URL } from "../seo";

const d = (s: string) => ({ "--d": s }) as CSSProperties;

const STEPS: ReadonlyArray<readonly [n: string, title: string, text: string]> = [
  ["01 · Store", "Keep the harvest safe, and counted.", "Register a lot, book space in a partner cold room, and see the fee before accepting. The facility counts every crate in; only that count becomes stock to sell."],
  ["02 · Decide", "Know its grade, and how long it keeps.", "The facility grades every lot A to D against one checklist, with the reasons in plain words. Keeping advice says “not enough evidence” when it cannot be sure."],
  ["03 · Sell", "Sell to a verified buyer, on the farmer’s terms.", "Buyers see crop, grade, quantity and place, never the farmer’s name. Crates leave storage only with the farmer’s one-time code."],
];

const ROLES: ReadonlyArray<readonly [role: string, text: string]> = [
  ["Farmer", "On a phone: today’s one next step, lots, storage, buyers and the pickup code."],
  ["Helper", "Acts for a farmer who is not online, only as far as the farmer allowed."],
  ["Facility operator", "On a tablet at the cold room: counts crates in, grades, releases with the code."],
  ["Buyer", "Finds graded supply, proposes terms, collects against a one-time code."],
  ["Admin", "Verifies buyers, approves crop checklists and watches grading for fairness."],
];

const STATUS: ReadonlyArray<{ label: string; title: string; items: string[] }> = [
  {
    label: "Built",
    title: "A working prototype of the full journey",
    items: ["Five roles, each with its own home", "Store, count, grade A to D, advise, list, hold, release", "Hosted, with sign-up for farmers, buyers and facility staff"],
  },
  {
    label: "Not yet",
    title: "Not done, and we say so",
    items: ["No pilot has run, so there are no field results", "No confirmed cold-room partner, farmer group or buyer", "No payments, SMS or offline mode"],
  },
  {
    label: "Next",
    title: "Proposed",
    items: ["A six-month pilot in Osogbo", "AI-assisted grading, planned for a later version, always confirmed by a person"],
  },
];

function Hero() {
  return (
    <section style={{ padding: "8px 0 0" }} aria-labelledby="hv-h">
      <div className="wrap">
        <div className="sv-hero hv-hero" data-dark>
          <svg className="sv-hero-ridge" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 120C160 80 300 110 440 90S700 50 860 90S1080 120 1200 96V220H0Z" fill="#337A4B" />
            <path d="M0 170C200 140 420 170 620 156S980 134 1200 160V220H0Z" fill="#245C37" />
          </svg>
          <div className="sv-grid">
            <div className="sv-copy">
              <nav className="crumb" aria-label="Breadcrumb">
                <Link href="/#work">Work</Link> / HarvestValue
              </nav>
              <div className="sv-mark">
                <i>
                  <HvMark />
                </i>
                HarvestValue
              </div>
              <h1 className="h1" id="hv-h">
                Store. Decide. Sell.
              </h1>
              <p className="sv-lede">A web app that helps smallholder vegetable farmers in Osun State keep their harvest safe in a partner cold room, know its grade, and sell to a verified buyer when the price is right.</p>
              <span className="sv-status">Working prototype. Pilot proposed in Osogbo.</span>
              <div className="hero-ctas">
                <ExternalLink className="btn btn-amber" href={HV_APP_URL}>
                  Open the app ↗
                </ExternalLink>
                <ExternalLink className="btn btn-ghostgreen" href={HV_SITE_URL}>
                  Project website ↗
                </ExternalLink>
              </div>
            </div>
            <div className="hv-stage">
              <Image className="hv-laptop" src="/harvestvalue/laptop-farmer-lot.png" alt="HarvestValue on a laptop: a farmer’s tomato lot, showing crates registered, counted by the facility and free to sell." width={1280} height={800} priority sizes="(max-width: 1068px) 90vw, 560px" />
              <Image className="hv-phone" src="/harvestvalue/phone-farmer-today.png" alt="HarvestValue on a phone: the farmer’s Today screen with one next step." width={390} height={844} sizes="200px" />
            </div>
          </div>
        </div>
        <div className="svfacts">
          <div className="svfact" data-r>
            <i aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 20V9l8-5 8 5v11M9 20v-6h6v6" />
              </svg>
            </i>
            <div>
              <b>Five roles in one app</b>
              <span>Farmer, helper, operator, buyer, admin</span>
            </div>
          </div>
          <div className="svfact" data-r style={d(".08s")}>
            <i aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" />
              </svg>
            </i>
            <div>
              <b>Counted and graded A to D</b>
              <span>Only crates the facility counted can be sold</span>
            </div>
          </div>
          <div className="svfact" data-r style={d(".16s")}>
            <i aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <rect x="5" y="11" width="14" height="9" rx="2" />
                <path d="M8 11V8a4 4 0 018 0v3" />
              </svg>
            </i>
            <div>
              <b>Released by a one-time code</b>
              <span>Crates leave only with the farmer’s code</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="sec" aria-labelledby="hv-how">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">How it helps</span>
          <h2 className="h2" id="hv-how">
            A good harvest should feed a family, not another season of debt.
          </h2>
          <p className="lede">Vegetables spoil fast, and farmers often sell in a hurry at a panic price. HarvestValue gives them a safe place to keep the harvest, a grade they can trust and a fair route to a buyer.</p>
        </div>
        <div className="trio">
          {STEPS.map(([n, t, x], i) => (
            <div key={n} className="tcard" data-r style={i ? d(i === 1 ? ".08s" : ".16s") : undefined}>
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

function Screens() {
  return (
    <section className="sec" aria-labelledby="hv-screens" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">The app</span>
          <h2 className="h2" id="hv-screens">
            One app, on any phone, tablet or laptop.
          </h2>
          <p className="lede">Screens from the running prototype, taken on sample data. Each person goes straight to their own home when they sign in.</p>
        </div>
        <div className="hv-shots">
          <figure data-r>
            <Image src="/harvestvalue/tablet-operator-grade.png" alt="A facility operator grading a lot on a tablet." width={834} height={1112} sizes="(max-width: 760px) 90vw, 300px" />
            <figcaption>Operator, grading on a tablet</figcaption>
          </figure>
          <figure data-r style={d(".08s")}>
            <Image src="/harvestvalue/laptop-buyer-supply.png" alt="A buyer finding graded supply on a laptop." width={1280} height={800} sizes="(max-width: 760px) 90vw, 560px" />
            <figcaption>Buyer, finding graded supply</figcaption>
          </figure>
          <figure data-r style={d(".16s")}>
            <Image src="/harvestvalue/phone-farmer-deal.png" alt="A farmer’s deal on a phone, with the one-time pickup code." width={390} height={844} sizes="(max-width: 760px) 60vw, 200px" />
            <figcaption>Farmer, deal and pickup code</figcaption>
          </figure>
        </div>
        <ul className="hv-roles" aria-label="Who uses HarvestValue">
          {ROLES.map(([r, t]) => (
            <li key={r} data-r>
              <b>{r}</b>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Live() {
  return (
    <section className="sec" aria-labelledby="hv-live" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="hv-live" data-r>
          <div className="hv-live-copy">
            <span className="eyebrow">Try it</span>
            <h2 className="h2" id="hv-live">
              The prototype is live.
            </h2>
            <p className="lede">Farmers, buyers and storage facility staff can create an account. Helpers join by invite from a farmer.</p>
            <div className="hero-ctas">
              <ExternalLink className="btn btn-ink" href={HV_APP_URL}>
                Sign in to the app ↗
              </ExternalLink>
              <ExternalLink className="btn btn-line" href={HV_SITE_URL}>
                Read the project site ↗
              </ExternalLink>
            </div>
          </div>
          <Image className="hv-live-img" src="/harvestvalue/live-sign-in.png" alt="The HarvestValue sign-in page: phone number or email, password, and a link to create an account." width={1600} height={1000} sizes="(max-width: 760px) 90vw, 520px" />
        </div>
      </div>
    </section>
  );
}

function Status() {
  return (
    <section className="sec" aria-labelledby="hv-status" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Honest status</span>
          <h2 className="h2" id="hv-status">
            What is built, what is not, what is next.
          </h2>
        </div>
        <div className="trio">
          {STATUS.map((c, i) => (
            <div key={c.label} className="tcard" data-r style={i ? d(i === 1 ? ".08s" : ".16s") : undefined}>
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
          Grades belong to the crates on a date, never to the farmer. Where a number is reported, observed or calculated, the app says which. Developed by Rare Gem Innovation Hub and built by Qarnayn Lab.
        </p>
      </div>
    </section>
  );
}

function NextProject() {
  return (
    <section style={{ paddingBottom: "clamp(88px,10vw,140px)" }} aria-label="Next project">
      <div className="wrap">
        <Link className="next next-sv" href="/smartverify" data-cursor="view">
          <div>
            <span className="mono" style={{ fontSize: 13, color: "#D7DFC9" }}>
              Next project
            </span>
            <b>SmartVerify</b>
            <span style={{ color: "#E6ECDD" }}>A medicine-checking app for families in Nigeria.</span>
          </div>
          <span className="go" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </section>
  );
}

export function HarvestValuePage() {
  return (
    <div className="sv hv">
      <Hero />
      <CaseStory study={HV_CASE} id="hv-case" />
      <Journey />
      <Screens />
      <Live />
      <Status />
      <MethodStory chapters={HV_CHAPTERS} project="HarvestValue" id="hv-where" />
      <NextProject />
    </div>
  );
}
