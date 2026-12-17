import type { Metadata, Viewport } from "next";

/**
 * Where the site is served, used for canonical links, the sitemap and share
 * images. In order: NEXT_PUBLIC_SITE_URL (set it once there is a custom
 * domain), then the Vercel project's production address (set by Vercel on
 * every build), then the local dev server.
 */
const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelProduction ? `https://${vercelProduction}` : "http://localhost:3000")
).replace(/\/$/, "");

export const SITE_NAME = "Qarnayn Lab";
export const CONTACT_EMAIL = "qarnaynlabs@gmail.com";
export const X_URL = "https://x.com/qarnaynlab";
export const LINKEDIN_URL = "https://www.linkedin.com/company/qarnaynlab";
export const GITHUB_URL = "https://github.com/qarnaynlab";

export const HOME_TITLE = "Qarnayn Lab: from the means to the proof";
export const HOME_DESCRIPTION =
  "A research and development lab from Osogbo, Nigeria. We find real problems in Nigeria and Africa and build working, tested proof that they can be solved.";

export const SV_TITLE = "SmartVerify · Qarnayn Lab";
export const SV_DESCRIPTION =
  "A medicine-checking app for families in Nigeria. Scan a pack; it checks the pack against that person’s list, then reminds them about doses. How it went from research to Ẹ̀rí.";

export const SV_SITE_URL = "https://smartverify-web.vercel.app/";

export const HV_TITLE = "HarvestValue · Qarnayn Lab";
export const HV_DESCRIPTION =
  "A web app that helps smallholder vegetable farmers in Osun State keep their harvest safe in a partner cold room, know its grade and sell to a verified buyer. Working prototype; pilot proposed.";
export const HV_APP_URL = "https://harvestvalue.netlify.app/sign-in";
export const HV_SITE_URL = "https://harvestvalueweb.vercel.app/";

export const viewport: Viewport = {
  themeColor: "#F4EEE4",
  colorScheme: "light",
  viewportFit: "cover",
};

/** Metadata for one page: title, description, canonical URL and social cards. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    applicationName: SITE_NAME,
    alternates: { canonical: path },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_NG",
      url: path,
      title,
      description,
    },
    twitter: { card: "summary_large_image", site: "@qarnaynlab", title, description },
    formatDetection: { telephone: false, email: false, address: false },
  };
}
