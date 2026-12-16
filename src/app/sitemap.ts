import type { MetadataRoute } from "next";

const siteUrl = "https://metersurgicals.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0 },
    { path: "/contact-us", priority: 0.7 },
    { path: "/products/msgs01", priority: 0.8 },
    { path: "/products/ortho-pack-a1", priority: 0.8 },
  ];

  return routes.map(({ path, priority }) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
