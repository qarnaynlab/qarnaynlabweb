import type { MetadataRoute } from "next";
import { HOME_DESCRIPTION, SITE_NAME } from "./_site/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: HOME_DESCRIPTION,
    start_url: "/",
    display: "browser",
    background_color: "#F4EEE4",
    theme_color: "#F4EEE4",
    lang: "en",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
