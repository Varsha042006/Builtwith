import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BUILTWITH — Built With Vision. Driven by Innovation.",
    short_name: "BUILTWITH",
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#040707",
    theme_color: "#040707",
    lang: "en",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/brand/builtwith-mark.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
