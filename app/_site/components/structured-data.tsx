import { CONTACT_EMAIL, GITHUB_URL, HOME_DESCRIPTION, LINKEDIN_URL, SITE_NAME, SITE_URL, HV_APP_URL, HV_DESCRIPTION, HV_SITE_URL, SV_DESCRIPTION, X_URL } from "../seo";
import { FAQS, TEAM } from "../data";

/** schema.org data for search engines. Only facts the pages themselves state (no ratings, prices or reviews). */
function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const ORG_ID = `${SITE_URL}/#organization`;

/** Who publishes the site. On every page. */
export function OrganizationJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "ResearchOrganization",
            "@id": ORG_ID,
            name: SITE_NAME,
            url: `${SITE_URL}/`,
            logo: `${SITE_URL}/icon.svg`,
            description: HOME_DESCRIPTION,
            email: CONTACT_EMAIL,
            slogan: "Sabab → Ẹ̀rí: from the means to the proof",
            address: { "@type": "PostalAddress", addressLocality: "Osogbo", addressCountry: "NG" },
            sameAs: [X_URL, LINKEDIN_URL, GITHUB_URL],
            founder: { "@type": "Person", name: TEAM[0].name, sameAs: [TEAM[0].linkedin, TEAM[0].x] },
            member: TEAM.map((p) => ({ "@type": "Person", name: p.name, jobTitle: p.role, sameAs: [p.linkedin, p.x].filter(Boolean) })),
          },
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            name: SITE_NAME,
            url: `${SITE_URL}/`,
            inLanguage: "en",
            publisher: { "@id": ORG_ID },
          },
        ],
      }}
    />
  );
}

/** The home page's FAQ. */
export function FaqJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      }}
    />
  );
}

/** The SmartVerify project page. */
export function SmartVerifyJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": `${SITE_URL}/smartverify`,
            url: `${SITE_URL}/smartverify`,
            name: "SmartVerify",
            description: SV_DESCRIPTION,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            breadcrumb: {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Work", item: `${SITE_URL}/#work` },
                { "@type": "ListItem", position: 2, name: "SmartVerify", item: `${SITE_URL}/smartverify` },
              ],
            },
            about: {
              "@type": "SoftwareApplication",
              name: "SmartVerify",
              applicationCategory: "HealthApplication",
              description: "A medicine-checking app for families in Nigeria. Scan a pack; it checks the pack against that person’s list, then reminds them about doses.",
              url: "https://smartverify-web.vercel.app/",
              creator: { "@id": ORG_ID },
            },
          },
        ],
      }}
    />
  );
}

/** The HarvestValue project page. */
export function HarvestValueJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": `${SITE_URL}/harvestvalue`,
            url: `${SITE_URL}/harvestvalue`,
            name: "HarvestValue",
            description: HV_DESCRIPTION,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            breadcrumb: {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Work", item: `${SITE_URL}/#work` },
                { "@type": "ListItem", position: 2, name: "HarvestValue", item: `${SITE_URL}/harvestvalue` },
              ],
            },
            about: {
              "@type": "WebApplication",
              name: "HarvestValue",
              applicationCategory: "BusinessApplication",
              description: "A web app that helps smallholder vegetable farmers store, grade and sell their harvest.",
              url: HV_APP_URL,
              sameAs: [HV_SITE_URL],
              creator: { "@id": ORG_ID },
            },
          },
        ],
      }}
    />
  );
}
