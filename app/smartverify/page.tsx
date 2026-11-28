import type { Metadata } from "next";
import { SmartVerifyJsonLd } from "../_site/components/structured-data";
import { SvMotion } from "../_site/components/sv-motion";
import { SV_DESCRIPTION, SV_TITLE, pageMetadata } from "../_site/seo";
import { SmartVerifyPage } from "../_site/sections/smartverify";

export const metadata: Metadata = pageMetadata({ title: SV_TITLE, description: SV_DESCRIPTION, path: "/smartverify" });

export default function SmartVerify() {
  return (
    <>
      <SmartVerifyPage />
      <SvMotion />
      <SmartVerifyJsonLd />
    </>
  );
}
