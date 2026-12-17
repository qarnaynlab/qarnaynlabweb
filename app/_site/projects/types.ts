import type { ReactNode } from "react";
import type { CaseStudy, Chapter } from "../data";

/**
 * The fixed structure of every project page. Each project fills this in; the page
 * component (sections/project-page.tsx) renders it in this order and no other:
 * hero, the problem up close, how it helps, the app, try it, honest status,
 * where it is on our method, next project.
 */
export type Cta = { label: string; href: string; external?: boolean; kind: "primary" | "secondary" };

export type Shot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  /** Sets how wide the picture is shown. */
  kind: "laptop" | "tablet" | "phone" | "phone-lg";
  /** Frame the picture like a device (screenshots with their own frame do not need it). */
  framed?: boolean;
};

export type ShotGroup = { title?: string; shots: Shot[] };

/** Where the reader can get the product. Real store links only appear once the product is in the stores. */
export type Access = {
  eyebrow: string;
  heading: string;
  text: string;
  ctas: Cta[];
  stores?: { playStore?: string; appStore?: string };
  image?: { src: string; alt: string; width: number; height: number; /** A phone screen: shown small and centred. */ portrait?: boolean };
};

export type StatusColumn = { label: string; title: string; items: string[] };

export type Project = {
  slug: string;
  name: string;
  theme: { hero: string; ridgeA: string; ridgeB: string; next: string };
  mark: ReactNode;
  hero: { h1: string; lede: string; status: string; ctas: Cta[]; stage: ReactNode };
  facts: ReadonlyArray<{ icon: ReactNode; title: string; text: string }>;
  problem: CaseStudy;
  how: { heading: string; lede?: string; cards: ReadonlyArray<readonly [n: string, title: string, text: string]> };
  app: { heading: string; lede: string; groups: ShotGroup[]; roles?: ReadonlyArray<readonly [role: string, text: string]> };
  access: Access;
  status: { columns: StatusColumn[]; note: string };
  chapters: Chapter[];
  next: { name: string; text: string; href: string };
};
