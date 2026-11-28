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
    heading: "Tested end to end. Now in people’s hands.",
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
