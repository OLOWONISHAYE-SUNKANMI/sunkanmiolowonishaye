import type { MetadataRoute } from "next";
import { portfolioConfig } from "@/data/portfolioData";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${portfolioConfig.personal.name} | Construction Software Engineer & CTO`,
    short_name: "Sunkanmi O.",
    description: portfolioConfig.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#09090b",
    theme_color: "#09090b",
    categories: ["business", "productivity", "technology"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "32x32",
        type: "image/x-icon",
      },
    ],
  };
}
