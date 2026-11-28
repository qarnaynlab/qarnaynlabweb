import type { Metadata } from "next";
import { HomeMotion } from "./_site/components/home-motion";
import { LivingValley } from "./_site/components/living-valley";
import { FaqJsonLd } from "./_site/components/structured-data";
import { HOME_DESCRIPTION, HOME_TITLE, pageMetadata } from "./_site/seo";
import { Contact, Faq } from "./_site/sections/faq-contact";
import { Hero } from "./_site/sections/hero";
import { Method } from "./_site/sections/method";
import { NameSection } from "./_site/sections/name";
import { Beliefs, Partners, Team } from "./_site/sections/people";
import { Work } from "./_site/sections/work";

export const metadata: Metadata = pageMetadata({ title: HOME_TITLE, description: HOME_DESCRIPTION, path: "/" });

export default function HomePage() {
  return (
    <>
      <Hero />
      <NameSection />
      <Method />
      <Work />
      <Beliefs />
      <Team />
      <Partners />
      <Faq />
      <Contact />
      <LivingValley />
      <HomeMotion />
      <FaqJsonLd />
    </>
  );
}
