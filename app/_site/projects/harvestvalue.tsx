import Image from "next/image";
import { HV_APP_URL, HV_SITE_URL } from "../seo";
import { HvMark } from "../components/icons";
import { HV_CASE, HV_CHAPTERS } from "../data";
import type { Project } from "./types";

function HvStage() {
  return (
    <div className="hv-stage">
      <Image className="hv-laptop" src="/harvestvalue/laptop-farmer-lot.png" alt="HarvestValue on a laptop: a farmer’s tomato lot, showing crates registered, counted by the facility and free to sell." width={1280} height={800} priority sizes="(max-width: 1068px) 90vw, 560px" />
      <Image className="hv-phone" src="/harvestvalue/phone-farmer-today.png" alt="HarvestValue on a phone: the farmer’s Today screen with one next step." width={390} height={844} sizes="200px" />
    </div>
  );
}

const icon = (children: React.ReactNode) => <svg viewBox="0 0 24 24">{children}</svg>;

export const harvestvalue: Project = {
  slug: "hv",
  name: "HarvestValue",
  theme: { hero: "#2A6B3F", ridgeA: "#337A4B", ridgeB: "#245C37", next: "#41533A" },
  mark: <HvMark />,
  hero: {
    h1: "Store. Decide. Sell.",
    lede: "A web app that helps smallholder vegetable farmers in Osun State keep their harvest safe in a partner cold room, know its grade, and sell to a verified buyer when the price is right.",
    status: "Working prototype. Pilot proposed in Osogbo.",
    ctas: [
      { label: "Open the app ↗", href: HV_APP_URL, external: true, kind: "primary" },
      { label: "Project website ↗", href: HV_SITE_URL, external: true, kind: "secondary" },
    ],
    stage: <HvStage />,
  },
  facts: [
    { icon: icon(<path d="M4 20V9l8-5 8 5v11M9 20v-6h6v6" />), title: "Five roles in one app", text: "Farmer, helper, operator, buyer, admin" },
    { icon: icon(<path d="M5 13l4 4L19 7" />), title: "Counted and graded A to D", text: "Only crates the facility counted can be sold" },
    {
      icon: icon(
        <>
          <rect x="5" y="11" width="14" height="9" rx="2" />
          <path d="M8 11V8a4 4 0 018 0v3" />
        </>,
      ),
      title: "Released by a one-time code",
      text: "Crates leave only with the farmer’s code",
    },
  ],
  problem: HV_CASE,
  how: {
    heading: "A good harvest should feed a family, not another season of debt.",
    lede: "Vegetables spoil fast, and farmers often sell in a hurry at a panic price. HarvestValue gives them a safe place to keep the harvest, a grade they can trust and a fair route to a buyer.",
    cards: [
      ["01 · Store", "Keep the harvest safe, and counted.", "Register a lot, book space in a partner cold room, and see the fee before accepting. The facility counts every crate in; only that count becomes stock to sell."],
      ["02 · Decide", "Know its grade, and how long it keeps.", "The facility grades every lot A to D against one checklist, with the reasons in plain words. Keeping advice says “not enough evidence” when it cannot be sure."],
      ["03 · Sell", "Sell to a verified buyer, on the farmer’s terms.", "Buyers see crop, grade, quantity and place, never the farmer’s name. Crates leave storage only with the farmer’s one-time code."],
    ],
  },
  app: {
    heading: "One app, on any phone, tablet or laptop.",
    lede: "Screens from the running prototype, taken on sample data. Each person goes straight to their own home when they sign in.",
    groups: [
      {
        shots: [
          { src: "/harvestvalue/tablet-operator-grade.png", alt: "A facility operator grading a lot on a tablet.", width: 834, height: 1112, caption: "Operator, grading on a tablet", kind: "tablet", framed: true },
          { src: "/harvestvalue/laptop-buyer-supply.png", alt: "A buyer finding graded supply on a laptop.", width: 1280, height: 800, caption: "Buyer, finding graded supply", kind: "laptop", framed: true },
          { src: "/harvestvalue/phone-farmer-deal.png", alt: "A farmer’s deal on a phone, with the one-time pickup code.", width: 390, height: 844, caption: "Farmer, deal and pickup code", kind: "phone", framed: true },
        ],
      },
    ],
    roles: [
      ["Farmer", "On a phone: today’s one next step, lots, storage, buyers and the pickup code."],
      ["Helper", "Acts for a farmer who is not online, only as far as the farmer allowed."],
      ["Facility operator", "On a tablet at the cold room: counts crates in, grades, releases with the code."],
      ["Buyer", "Finds graded supply, proposes terms, collects against a one-time code."],
      ["Admin", "Verifies buyers, approves crop checklists and watches grading for fairness."],
    ],
  },
  access: {
    eyebrow: "Try it",
    heading: "The prototype is live.",
    text: "Farmers, buyers and storage facility staff can create an account. Helpers join by invite from a farmer.",
    ctas: [
      { label: "Sign in to the app ↗", href: HV_APP_URL, external: true, kind: "primary" },
      { label: "Read the project site ↗", href: HV_SITE_URL, external: true, kind: "secondary" },
    ],
    image: { src: "/harvestvalue/live-sign-in.png", alt: "The HarvestValue sign-in page: phone number or email, password, and a link to create an account.", width: 1600, height: 1000 },
  },
  status: {
    columns: [
      { label: "Built", title: "A working prototype of the full journey", items: ["Five roles, each with its own home", "Store, count, grade A to D, advise, list, hold, release", "Hosted, with sign-up for farmers, buyers and facility staff"] },
      { label: "Not yet", title: "Not done, and we say so", items: ["No pilot has run, so there are no field results", "No confirmed cold-room partner, farmer group or buyer", "No payments, SMS or offline mode"] },
      { label: "Next", title: "Proposed", items: ["A six-month pilot in Osogbo", "AI-assisted grading, planned for a later version, always confirmed by a person"] },
    ],
    note: "Grades belong to the crates on a date, never to the farmer. Where a number is reported, observed or calculated, the app says which. Developed by Rare Gem Innovation Hub and built by Qarnayn Lab.",
  },
  chapters: HV_CHAPTERS,
  next: { name: "SmartVerify", text: "A medicine-checking app for families in Nigeria.", href: "/smartverify" },
};
