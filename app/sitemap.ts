import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE_URL = "https://guillermoalbert.dev";

const ALTERNATES = {
  languages: {
    es: `${SITE_URL}/`,
    en: `${SITE_URL}/en`,
    fr: `${SITE_URL}/fr`,
  },
};

export default function sitemap(): MetadataRoute.Sitemap {
  // Bump this date when the page content actually changes — a fresh date on
  // every build teaches crawlers to ignore the sitemap.
  const lastModified = new Date("2026-12-22");
  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      alternates: ALTERNATES,
    },
    {
      url: `${SITE_URL}/en`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: ALTERNATES,
    },
    {
      url: `${SITE_URL}/fr`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: ALTERNATES,
    },
    // Add /work/[slug] here as case studies are created.
  ];
}
