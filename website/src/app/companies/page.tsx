import type { Metadata } from "next";
import { Building2 } from "lucide-react";
import { formatDate, getCompanies, getSite } from "@/lib/repos";
import { Shell } from "@/components/shell";
import { AuthorRow, MetaLine, PageHeader } from "@/components/page-parts";
import { CompanySearch } from "@/components/companies";

export const metadata: Metadata = { title: "All companies", description: "Frequently asked LeetCode questions for 400+ companies, ranked by frequency." };

export default function Companies() {
  const site = getSite();
  const { companies, source, updated } = getCompanies();
  return (
    <Shell current="companies">
      <PageHeader
        meta={<MetaLine parts={[`${companies.length} companies`, `${companies.reduce((n, c) => n + c.total, 0).toLocaleString("en-US")} questions`, `Data updated ${formatDate(updated)}`]} />}
        icon={<span className="inline-grid size-11 place-items-center rounded-[11px] bg-white/[0.04] text-primary ring-1 ring-white/10"><Building2 className="size-5" /></span>}
        title="Every company, every question"
        subtitle="Pick your target company to see its most frequently asked LeetCode questions, what's been asked in the last three months, and the topics it leans on."
        actions={<AuthorRow copyText={`${site.url}`} shareTitle="Company-wise DSA questions" star={{ href: site.url, repo: site.name, stars: site.stars }} />}
      />
      <div className="px-5 py-9 md:px-10">
        <CompanySearch companies={companies.map((c) => ({ name: c.name, slug: c.slug, total: c.total, recent: c.recent }))} limit={1000} />
        <p className="mt-3 text-[12px] text-fg-muted">
          Data: <a className="text-primary hover:underline" href={`https://github.com/${source}`}>{source}</a>, community-reported.
        </p>
      </div>
    </Shell>
  );
}
