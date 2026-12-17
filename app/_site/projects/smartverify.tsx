import { CONTACT_EMAIL, SV_SITE_URL } from "../seo";
import { Q_PATH, SvShield } from "../components/icons";
import { SV_CASE, SV_CHAPTERS, SV_CHECKS } from "../data";
import type { Project } from "./types";

function SvStage() {
  return (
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
  );
}

const icon = (d: string) => (
  <svg viewBox="0 0 24 24">
    <path d={d} />
  </svg>
);

const shot = (name: string, alt: string, caption: string, kind: "phone" | "phone-lg" = "phone-lg") => ({
  src: `/smartverify/${name}.webp`,
  alt,
  width: 600,
  height: 1304,
  caption,
  kind,
});

export const smartverify: Project = {
  slug: "sv",
  name: "SmartVerify",
  theme: { hero: "#41533A", ridgeA: "#4C6043", ridgeB: "#364630", next: "#2A6B3F" },
  mark: <SvShield />,
  hero: {
    h1: "Check a medicine against the person taking it.",
    lede: "A medicine-checking app for families in Nigeria. Scan a pack; it checks the pack against that person’s list, then reminds them about doses.",
    status: "Prototype built and tested. App launch in progress.",
    ctas: [
      { label: "Try it with us", href: "#sv-try", kind: "primary" },
      { label: "Project website ↗", href: SV_SITE_URL, external: true, kind: "secondary" },
    ],
    stage: <SvStage />,
  },
  facts: [
    { icon: icon("M4 6.5l1.5 1.5 3-3M4 13.5l1.5 1.5 3-3M11.5 7h8.5M11.5 14h8.5M4 19.5h16"), title: "11 checks on every scan", text: "In plain words, not medical jargon" },
    { icon: icon("M12.5 7.5a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0ZM2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.3a3.5 3.5 0 010 6.4M18 14.4c2.1.7 3.5 2.6 3.5 5.6"), title: "One app for the whole family", text: "Up to 10 people, each with their own list" },
    { icon: icon("M4 7h3l2-3h6l2 3h3v12H4zM15.5 13a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0ZM3 3l18 18"), title: "We never save the photo", text: "Read in memory, then dropped" },
  ],
  problem: SV_CASE,
  how: {
    heading: "Scan. Check. Remind.",
    cards: [
      ["01", "Scan the pack", "Point your camera at the label and choose who it’s for. No typing long medicine names."],
      ["02", "See a clear answer", "It checks the medicine against that person’s list and says, in plain words, what to do next."],
      ["03", "Never miss a dose", "Add it to their medicines and get a reminder for every dose, for everyone you look after."],
    ],
  },
  app: {
    heading: "A phone app for the whole family.",
    lede: "Screens from the running app, taken on a phone with demo data. There are only four answers, and when the app does not know, it says so instead of guessing.",
    groups: [
      {
        title: "Scan, check, remind",
        shots: [
          shot("scan", "The SmartVerify scan screen asking you to fit the medicine label inside the frame.", "Scan the label"),
          shot("check-clear", "A result reading: No problems found in the checks we ran.", "A clear answer, with every check listed"),
          shot("today", "The Today screen listing every dose due for each person in the family.", "Every dose, for everyone"),
        ],
      },
      {
        title: "Four answers, never a guess",
        shots: [
          shot("dont-take", "A red result reading: Don’t take this yet.", "Don’t take this yet"),
          shot("check-pharmacist", "An amber result reading: Check with a pharmacist.", "Check with a pharmacist"),
          shot("cant-check", "A grey result reading: We couldn’t check this.", "We couldn’t check this"),
          shot("family", "The Family screen showing three people, each with their own medicines.", "Up to ten people"),
        ],
      },
    ],
  },
  access: {
    eyebrow: "Try it",
    heading: "Be one of the first to try it.",
    text: "SmartVerify is not in the app stores yet. We are testing it with a small group first. Write to us and we will get you a test build and tell you what we would like you to look at.",
    ctas: [
      { label: "Ask to try it", href: `mailto:${CONTACT_EMAIL}?subject=I%20would%20like%20to%20try%20SmartVerify`, kind: "primary" },
      { label: "Work with us", href: "/#contact", kind: "secondary" },
    ],
    image: { src: "/smartverify/welcome.webp", alt: "The SmartVerify welcome screen: Take the right medicine, the right way, at the right time, and carry your list.", width: 600, height: 1304, portrait: true },
  },
  status: {
    columns: [
      {
        label: "Built",
        title: "A working prototype",
        items: ["Scan, 11 checks and a plain-words answer", "Family lists for up to 10 people, with reminders", "NAFDAC register lookup and nearby pharmacies"],
      },
      {
        label: "Not yet",
        title: "Not done, and we say so",
        items: ["Clinical data is awaiting pharmacist review", "Not tested with real families", "Not in the app stores. We do not check whether a pack is genuine"],
      },
      {
        label: "Next",
        title: "Launch",
        items: ["Pharmacists review every clinical rule", "Release to the app stores", "Testing with real families and pharmacies"],
      },
    ],
    note: "SmartVerify flags risks and explains why. People make the decisions. It is a research prototype, not a medical device.",
  },
  chapters: SV_CHAPTERS,
  next: { name: "HarvestValue", text: "A web app that helps vegetable farmers store, grade and sell their harvest.", href: "/harvestvalue" },
};
