import type { Metadata } from "next";
import { ViewTransition } from "react";
import { SiteFooter } from "./_site/components/site-footer";
import { SiteHeader } from "./_site/components/site-header";
import { Reveals } from "./_site/components/reveals";
import { Cursor, ScrollProgress, SiteMotion } from "./_site/components/site-motion";
import { OrganizationJsonLd } from "./_site/components/structured-data";
import { EARLY_MOTION_SCRIPT } from "./_site/motion";
import { HOME_DESCRIPTION, HOME_TITLE, SITE_NAME, SITE_URL } from "./_site/seo";
import "./globals.css";
import "./_site/site.css";

export { viewport } from "./_site/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: `${SITE_URL}/` }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
};

// The prototype's fonts: Inter Tight (display), Inter (text), DM Mono (labels); DM Sans and Plus Jakarta Sans for the SmartVerify phone.
const GOOGLE_FONTS =
  "https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Inter:wght@400;500;600&family=Inter+Tight:wght@500;600;700;800&family=DM+Sans:wght@400;500;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={GOOGLE_FONTS} />
        <script dangerouslySetInnerHTML={{ __html: EARLY_MOTION_SCRIPT }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <ScrollProgress />
        <SiteHeader />
        <main id="main">
          <ViewTransition>{children}</ViewTransition>
        </main>
        <SiteFooter />
        <Cursor />
        <SiteMotion />
        <Reveals />
        <OrganizationJsonLd />
      </body>
    </html>
  );
}
