import type { Metadata } from "next";
import { SvMotion } from "../_site/components/sv-motion";
import { HarvestValueJsonLd } from "../_site/components/structured-data";
import { HV_DESCRIPTION, HV_TITLE, pageMetadata } from "../_site/seo";
import { HarvestValuePage } from "../_site/sections/harvestvalue";

export const metadata: Metadata = pageMetadata({ title: HV_TITLE, description: HV_DESCRIPTION, path: "/harvestvalue" });

export default function HarvestValue() {
  return (
    <>
      <HarvestValuePage />
      <SvMotion />
      <HarvestValueJsonLd />
    </>
  );
}
