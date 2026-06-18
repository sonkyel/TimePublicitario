import type { MetadataRoute } from "next";

const SITE_URL = "https://www.timepublicitario.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    { path: "", priority: 1, freq: "weekly" as const },
    { path: "/realizados", priority: 0.9, freq: "weekly" as const },
    { path: "/exclusivo", priority: 0.8, freq: "monthly" as const },
    { path: "/detalles", priority: 0.7, freq: "monthly" as const },
    { path: "/anfitrionaje", priority: 0.7, freq: "monthly" as const },
    { path: "/contacto", priority: 0.6, freq: "yearly" as const },
  ];
  return routes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.freq,
    priority: r.priority,
  }));
}
