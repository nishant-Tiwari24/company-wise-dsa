import type { MetadataRoute } from "next";
import { getCompanies, getSite, hasCompanies } from "@/lib/repos";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSite();
  return [
    { url: `${SITE_URL}/`, lastModified: site.pushed, priority: 1 },
    ...site.docs.filter((d) => d.slug).map((d) => ({ url: `${SITE_URL}/${d.slug}/`, lastModified: site.pushed, priority: 0.8 })),
    ...(hasCompanies() ? [{ url: `${SITE_URL}/companies/`, priority: 0.9 }, ...getCompanies().companies.map((c) => ({ url: `${SITE_URL}/companies/${c.slug}/`, priority: 0.7 }))] : []),
  ];
}
