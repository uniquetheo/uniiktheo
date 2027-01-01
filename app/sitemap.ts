import type { MetadataRoute } from "next";
import { projects } from "@/lib/portfolio-data";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    { url: `${site.url}/portfolio` },
    ...projects.map((project) => ({
      url: `${site.url}/portfolio/${project.slug}`,
    })),
  ];
}
