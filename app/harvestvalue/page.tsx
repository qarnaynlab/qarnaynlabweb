import type { Metadata } from "next";
import { HarvestValueJsonLd } from "../_site/components/structured-data";
import { SvMotion } from "../_site/components/sv-motion";
import { harvestvalue } from "../_site/projects/harvestvalue";
import { HV_DESCRIPTION, HV_TITLE, pageMetadata } from "../_site/seo";
import { ProjectPage } from "../_site/sections/project-page";

export const metadata: Metadata = pageMetadata({ title: HV_TITLE, description: HV_DESCRIPTION, path: "/harvestvalue" });

export default function HarvestValue() {
  return (
    <>
      <ProjectPage project={harvestvalue} />
      <SvMotion />
      <HarvestValueJsonLd />
    </>
  );
}
