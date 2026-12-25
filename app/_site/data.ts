/** Page copy, kept word for word from the approved prototype. */

export const STEPS: ReadonlyArray<readonly [title: string, text: string]> = [
  ["Research", "Go where people are. Gather evidence that a problem is real, in our community, Nigeria, Africa or the world."],
  ["Identify", "Read the research and name the gap nobody has closed."],
  ["Plan", "Decide the smallest thing that would prove it can be solved."],
  ["Design", "Shape it with the people who will use it, and keep it explainable."],
  ["Build", "Make the smallest working proof: a prototype or MVP."],
  ["Test & share", "Evaluate honestly, publish what we learn, and seek funding to take it further. That is Ẹ̀rí."],
];

export type Person = { name: string; role: string; img: string; linkedin: string; x?: string };

export const TEAM: Person[] = [
  { name: "Tijani Zulukhanini", role: "Software engineer", img: "/team/tijani.jpg", linkedin: "https://www.linkedin.com/in/zidotech/", x: "https://x.com/Zidotech" },
  { name: "Fabiyi Pelumi", role: "Software engineer", img: "/team/pelumi.jpg", linkedin: "https://www.linkedin.com/in/fabiyi-pelumi-bb888943a/", x: "https://x.com/cipher_120" },
  { name: "Yusuf Mohammed", role: "Backend & AI engineer", img: "/team/mohammed.jpg", linkedin: "https://www.linkedin.com/in/muhammed-yusuf-75a935365/" },
  { name: "AbdulAzeez Adedayo", role: "AI/ML engineer & data analyst", img: "/team/azeez.jpg", linkedin: "https://www.linkedin.com/in/abdulazeezadedayo/", x: "https://x.com/hadehdhayor" },
  { name: "Olaide Fareedah", role: "Researcher & software developer", img: "/team/fareedah.jpg", linkedin: "https://www.linkedin.com/in/olaide-faridat-b56014447", x: "https://x.com/shebuildscode" },
];

export const BELIEFS = [
  "Real problems, not shiny tools.",
  "Do not guess. Every claim needs evidence.",
  "Where safety is involved, systems must be explainable.",
  "Evidence before features.",
  "Improve constantly.",
  "Speed of execution matters.",
];

export const PARTNER_TYPES: ReadonlyArray<readonly [string, string]> = [
  ["Hospitals", "Test a safety system with your pharmacists and nurses."],
  ["Researchers", "Study a problem with us, or evaluate a proof."],
  ["Funders", "Take a tested proof further."],
  ["Government & NGOs", "Bring a public problem we can help solve."],
];

/** FAQ answers as plain text (for structured data); the page renders the last one with links. */
export const FAQS: ReadonlyArray<readonly [string, string]> = [
  ["What is Qarnayn Lab?", "A research and development lab from Osogbo, Nigeria. We find real problems in Nigeria and Africa and build working, tested proof that they can be solved."],
  ["What does “Sabab → Ẹ̀rí” mean?", "From the means to the proof. Sabab is the means (knowledge, research, engineering). Ẹ̀rí is Yoruba for evidence, proof, testimony or data."],
  ["Do your safety tools make clinical decisions?", "No. Our engines flag risks and explain why; people make the decisions. Projects shown are research prototypes, not medical devices."],
  ["What areas do you work in?", "Health first, starting with medication safety, then AI, education and agriculture."],
  ["Can we partner with you?", "Yes. Hospitals, researchers, funders and partners can reach us through Work with us."],
  ["How can I follow the work?", "Follow @qarnaynlab on X, Qarnayn Lab on LinkedIn and qarnaynlab on GitHub, or write to qarnaynlabs@gmail.com."],
];

/* ── SmartVerify ── */

export const SV_CHECKS: ReadonlyArray<readonly [string, string]> = [
  ["Name matches the list", "Same medicine as on her list"],
  ["Strength", "125 mg/5 mL, same as her list"],
  ["Dose for age and weight", "5 mL for 12 kg"],
  ["NAFDAC registration", "Registered with NAFDAC · A4-1234"],
  ["Expiry", "Suspension · expiry 03/2027"],
];

export type Chapter = {
  k: string;
  title: string;
  status: string;
  heading: string;
  body: string;
  items: string[];
  link?: { href: string; label: string; external: boolean };
  next?: boolean;
};

export const SV_CHAPTERS: Chapter[] = [
  {
    k: "01",
    title: "Research",
    status: "Done",
    heading: "What we read before writing any code.",
    body: "Self-medication is common in Nigeria. A 2026 systematic review pooled 91 studies with 37,359 people and found that 67.8% self-medicate. Antibiotics came first, then painkillers and antimalarials. People did it for illnesses they saw as minor, because they had used the medicine before, to save time or money, and because medicines are easy to buy.",
    items: [
      "How medicines are bought and given at home, often by one person for the whole family.",
      "NAFDAC’s public Green Book register: what a registration number can tell you, and what it can’t.",
      "Real medicine packs: where the strength, form, expiry and NAFDAC number sit on the label.",
    ],
    link: {
      href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13527815/",
      label: "Muoka CG et al. Self-Medication Practices in Nigeria: A Systematic Review and Meta-Analysis. Niger Med J, 2026 ↗",
      external: true,
    },
  },
  {
    k: "02",
    title: "Identify",
    status: "Done",
    heading: "The gap: nobody checks the pack against the person.",
    body: "Medicines are bought and given without a check against the person who will take them: their age and weight, their allergies, and everything else they already take. The label holds the answers, but it is small and easy to misread. A NAFDAC number is printed on the pack, but few people look it up.",
    items: [
      "The wrong strength, or a dose that does not fit a child’s age and weight.",
      "A known allergy, like penicillin, missed at the pharmacy counter.",
      "The same ingredient twice, like paracetamol hiding in two medicines.",
      "Medicines that do not mix with what the person already takes.",
    ],
  },
  {
    k: "03",
    title: "Plan",
    status: "Done",
    heading: "Rules we set before building.",
    body: "We wrote the whole system down first, with the rules it must never break.",
    items: [
      "Checks are fixed rules over a reviewed knowledge base. No AI makes clinical decisions.",
      "Every result says why, in plain words. People make the decisions.",
      "The label photo is read in memory and dropped. It is never stored.",
      "Each person’s data is seen only by their own account.",
      "Nigeria first, built on NAFDAC’s own data. We say “registered with NAFDAC”, never “genuine”.",
    ],
  },
  {
    k: "04",
    title: "Design",
    status: "Done",
    heading: "Scan. Check. Remind.",
    body: "One flow, built for a busy parent at a pharmacy counter.",
    items: [
      "Scan the pack and choose who it is for. No typing long medicine names.",
      "One clear answer, in plain words, with what to do next.",
      "“Not checked” when we cannot know. We never guess.",
      "One Today screen with every dose for up to 10 people.",
      "A wallet card to show at the pharmacy.",
    ],
  },
  {
    k: "05",
    title: "Build",
    status: "Done",
    heading: "A phone app, a checks engine and a label reader.",
    body: "The app and our server run the same checks, so an answer means the same thing everywhere.",
    items: [
      "11 checks on every scan: name, strength, dose for age and weight, allergies, interactions, same ingredient twice, and more.",
      "A label reader that finds the strength, form, expiry and NAFDAC number on the pack.",
      "A NAFDAC Green Book lookup, and search by medicine, brand or company.",
      "Reminders with Taken, Snooze and Skip, and a heads-up before a medicine runs out.",
      "Export your data, sign out everywhere, or delete your account from inside the app.",
    ],
  },
  {
    k: "06",
    title: "Test & share",
    status: "Tested",
    heading: "Tested end to end. Not yet with real families.",
    body: "Every change runs the full test suite before it lands.",
    items: [
      "Automated tests on a real database, plus one test that walks the whole journey, sign-up to reminder.",
      "A security sweep tries every endpoint with someone else’s account.",
      "Label reading measured on real pack photos, with accuracy floors it must keep.",
      "Hands-on testing on phones, and a public website to share it.",
    ],
    link: { href: "https://smartverify-web.vercel.app/", label: "smartverify-web.vercel.app ↗", external: true },
  },
  {
    k: "Next",
    title: "Launch",
    status: "In progress",
    heading: "App launch in progress.",
    body: "Before release, pharmacists review every clinical rule. Our servers refuse to go live with a rule that has not been signed off.",
    items: [
      "Clinical review of the knowledge base by pharmacists.",
      "Release to the app stores.",
      "Open to hospitals, pharmacists and researchers who want to help review it.",
    ],
    link: { href: "/#contact", label: "Work with us →", external: false },
    next: true,
  },
];

/* ── Case studies: the problem, told as a story ── */

export type CaseStudy = {
  eyebrow: string;
  heading: string;
  /** Paragraphs in the second person; the last one is the turn. */
  scene: string[];
  /** Says plainly where the story comes from. */
  note: string;
  facts: ReadonlyArray<readonly [big: string, text: string]>;
  source?: { label: string; href?: string };
  close: string;
};

export const SV_CASE: CaseStudy = {
  eyebrow: "The problem, up close",
  heading: "Eleven at night. A pack in your hand.",
  scene: [
    "Your little one has a fever, and it is not coming down. Earlier in the evening you gave her something from the cupboard.",
    "The chemist down the road is still open. You describe the symptoms, you are handed a pack, you pay, you go home.",
    "Now, in the dark room, holding that pack, you have one question: is this all right to give her, with what she has already had tonight?",
    "Nobody at that counter asked you. Nobody checked. And there is no one to call at that hour.",
  ],
  note: "This scene is made up to show the problem. It is not a case we recorded.",
  facts: [
    ["67.8%", "of people across 91 Nigerian studies (about 37,400 people) said they treat themselves."],
    ["85.4%", "of 658 pharmacy customers in Ibadan self-medicate, and 60.4% believe over-the-counter drugs are harmless."],
    ["22.3%", "would simply take more when a medicine did not work. Only 31.6% would see a pharmacist or doctor."],
  ],
  source: { label: "Muoka CG et al., Niger Med J, 2026; Ibadan community-pharmacy survey, BMJ Open, 2023" },
  close: "Self-medication is not the villain. In many places the pharmacy is the nearest clinic. The danger starts at one point: when nobody can check the pack against the person.",
};

export const HV_CASE: CaseStudy = {
  eyebrow: "The problem, up close",
  heading: "You did everything right. The market was already flooded.",
  scene: [
    "Imagine you are Kudirat Salami, a tomato farmer in Apaadi, Oyo State. You picked early. You packed with care. You paid for transport.",
    "Then bad roads and checkpoints held you up. When you finally reach the market, it is already flooded with tomatoes.",
    "You sell nothing. And you are asked to pay to throw your harvest away.",
  ],
  note: "Her account was reported by The ICIR on 4 February 2026. We did not interview her.",
  facts: [
    ["Not a bad harvest", "A bad after-harvest. The loss happens in the days after the crop leaves the field."],
    ["3 things missing", "A safe place to wait, an honest record of quality, and a buyer who is ready."],
  ],
  source: { label: "The ICIR, 4 February 2026" },
  close: "With a cold room nearby she could have waited. With a grade she could have shown her quality. With a buyer ready she would have been paid, not charged. That is what HarvestValue is for.",
};

export const HV_CHAPTERS: Chapter[] = [
  {
    k: "01",
    title: "Research",
    status: "Done",
    heading: "Where the harvest loses its value.",
    body: "We started from one question: how can a digital platform improve market access, price transparency and trust between smallholder farmers and produce traders, so less is lost after harvest and more becomes income? SDG 1, No Poverty, was too big on its own, so we asked whose income is lost to something fixable.",
    items: [
      "Smallholder farmers, then the point in the chain where value leaks: after harvest.",
      "Tomato and pepper, because they spoil fastest.",
      "Most of the loss is not produce thrown away. It is produce sold cheap or downgraded, so we built for timing and price, not just storage.",
    ],
  },
  {
    k: "02",
    title: "Identify",
    status: "Done",
    heading: "The gap: nowhere to wait, no honest record, no ready buyer.",
    body: "The moment a farmer harvests, the clock starts. Sell now at whatever price the market gives, store if there is anywhere safe, or travel and hope it arrives before it spoils. They are betting blindfolded.",
    items: [
      "A safe place to wait. Time is what lets a fair price happen.",
      "An honest record of quality that a buyer can trust.",
      "A buyer who is ready at the right moment.",
    ],
  },
  {
    k: "03",
    title: "Plan",
    status: "Done",
    heading: "Rules we set before building.",
    body: "We wrote the plan and the rules first, and agreed them before any screen was built.",
    items: [
      "What a farmer says, what the facility counted and what we calculated are labelled differently. Nothing is dressed up.",
      "The farmer stays in control: crates leave storage only with their one-time code.",
      "A grade belongs to the crates on a date, never to the farmer. No farmer scores or rankings.",
      "No AI makes the final call. A person confirms every grade.",
      "No payments: farmer and buyer agree payment directly, and the app records the agreed price only.",
    ],
  },
  {
    k: "04",
    title: "Design",
    status: "Done",
    heading: "One app, five roles, one next step.",
    body: "Each person goes straight to their own home: farmers to Today, helpers to the farmers they help, facility staff to the facility, buyers to Find supply, admins to the review queue.",
    items: [
      "Big numbers and one next step for a farmer on a phone.",
      "A tablet view for the operator standing at the cold room.",
      "Grades and advice written in plain words, with the reasons. “Not enough evidence” when we cannot be sure.",
      "Loading, empty, error and offline states designed for every screen.",
    ],
  },
  {
    k: "05",
    title: "Build",
    status: "Done",
    heading: "Store, count, grade, list, hold, release.",
    body: "The full journey of a harvest works end to end in the web app.",
    items: [
      "Farmers, buyers and facility staff create their own accounts. Helpers join by invite from a farmer.",
      "The facility counts crates in. Only that count becomes stock that can be sold.",
      "Grades A to D against a crop checklist, approved by the facility.",
      "Verified buyers see crop, grade, quantity and place, never the farmer’s name.",
      "Release only with the farmer’s one-time code.",
    ],
  },
  {
    k: "06",
    title: "Test & share",
    status: "Tested",
    heading: "Walked through end to end. Not yet with real farmers.",
    body: "The team has walked one harvest through the hosted app, from sign-up to release with the code. No farmer has used it yet, and we say so.",
    items: [
      "Automated tests on a real database, plus a browser check of the main journey.",
      "A full walk-through on the hosted app by the team: sign-up, storage, grading, a buyer deal and release.",
      "A project website and a live app anyone can open.",
    ],
    link: { href: "https://harvestvalue.netlify.app/sign-in", label: "harvestvalue.netlify.app ↗", external: true },
  },
  {
    k: "Next",
    title: "Pilot",
    status: "Proposed",
    heading: "A six-month pilot in Osogbo.",
    body: "Four steps with a checkpoint after each: prepare with farmer groups, storage sites and buyers; build; use it for real; then compare what farmers earn from stored and unstored crops and decide honestly whether to scale, adapt or stop.",
    items: [
      "A cold-room partner, a farmer group and buyers, none of them confirmed yet.",
      "AI-assisted grading from a phone photo, always confirmed by a person.",
      "Open to funders, partners and graders who want to help.",
    ],
    link: { href: "/#contact", label: "Work with us →", external: false },
    next: true,
  },
];
