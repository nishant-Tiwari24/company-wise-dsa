import Link from "next/link";
import { ArrowRight, ExternalLink, FileText, Link2, Star } from "lucide-react";
import { compact, formatDate, getCompanies, getSite, hasCompanies, type Doc } from "@/lib/repos";
import { Shell, docHref, monoLabel } from "./shell";
import { RepoTile } from "./icons";
import { AuthorRow, ContentWithToc, MetaLine, PageHeader } from "./page-parts";
import { CountUp, StarCount } from "./client";
import { CompanySearch } from "./companies";
import { DriveGrid, FolderButton } from "./drive";
import { getDrive } from "@/lib/drive";

function StarAside() {
  const site = getSite();
  return (
    <>
      <p className={`${monoLabel} mb-2.5 text-faint`}>Enjoying this?</p>
      <p className="text-[12.5px] leading-relaxed text-fg-muted">A star helps other students find it.</p>
      <a href={site.url} className="mt-3 inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-[12.5px] font-medium text-primary-foreground shadow-[0_0_0_1px_var(--primary),0_6px_20px_-8px_var(--accent-line)] hover:bg-[var(--accent-fill-hover)]">
        <Star className="size-3.5 fill-current" /> Star · <StarCount repo={site.name} initial={site.stars} className="tabular-nums" />
      </a>
    </>
  );
}

function SourceBar({ doc }: { doc?: Doc | null }) {
  const site = getSite();
  return (
    <section className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 md:px-10">
      <a href={doc?.sourceUrl ?? site.url} className="font-mono text-[12px] text-fg-muted hover:text-primary">
        {`nishant-Tiwari24/${site.name}${doc ? `/${doc.file}` : ""}`}
      </a>
      <a href={site.url} className="inline-flex items-center gap-1.5 font-mono text-[12px] text-fg-muted hover:text-primary">
        <Star className="size-3 fill-current text-primary" /> <StarCount repo={site.name} initial={site.stars} className="tabular-nums text-foreground" /> stars · {compact(site.forks)} forks <ExternalLink className="size-3" />
      </a>
    </section>
  );
}

const NextCard = ({ d }: { d: Doc }) => (
  <Link href={docHref(d.slug)} className="group mt-12 flex items-center justify-between rounded-lg border border-line px-4 py-3.5 transition hover:border-accent-line">
    <span>
      <span className={`${monoLabel} block text-faint`}>Next</span>
      <span className="mt-0.5 block text-[14px] font-medium text-foreground">{d.title}</span>
    </span>
    <ArrowRight className="size-4 text-faint transition group-hover:translate-x-0.5 group-hover:text-primary" />
  </Link>
);

/** Site home: the repo's README (or its only guide) with every other guide one click away. */
export function SiteHome() {
  const site = getSite();
  const guides = site.docs.filter((d) => d.slug);
  // a repo with no README opens on its first guide
  const lead = site.readme ?? (guides.length === 1 ? guides[0] : null);
  const listed = guides.filter((d) => d !== lead);
  const links = site.docs.reduce((n, d) => n + d.links, 0);
  const comp = hasCompanies() ? getCompanies() : null;
  const questions = comp ? comp.companies.reduce((n, c) => n + c.total, 0) : 0;
  const drive = getDrive();
  const driveTotal = drive.reduce((n, d) => n + d.count, 0);
  const featured = drive.flatMap((d) => d.groups.flatMap((g) => g.files)).filter((f) => f.kind === "pdf").slice(0, 8);
  const toc = [
    ...(listed.length ? [{ id: "guides", text: "Guides" }] : []),
    ...(drive.length ? [{ id: "drive", text: "Drive library" }] : []),
    ...(comp ? [{ id: "companies", text: "Company-wise questions" }] : []),
    ...(lead ? [{ id: "readme", text: lead === site.readme ? "README" : lead.title }, ...lead.headings.slice(0, 14)] : []),
  ];
  const stats = [
    { label: "GitHub stars", value: <CountUp to={site.stars} />, accent: true },
    { label: "Forks", value: compact(site.forks) },
    comp ? { label: "Companies", value: comp.companies.length } : { label: "Guides", value: site.docs.length },
    comp ? { label: "Questions", value: compact(questions) } : links ? { label: "Free links", value: links } : { label: "Reading time", value: `${site.docs.reduce((n, d) => n + d.minutes, 0)} min` },
  ];
  return (
    <Shell>
      <PageHeader
        meta={<MetaLine parts={[site.section.title, `${site.docs.length} ${site.docs.length === 1 ? "guide" : "guides"}`, ...(links ? [`${links} links`] : []), `Updated ${formatDate(site.pushed)}`]} />}
        icon={<RepoTile name={site.name} size={44} />}
        title={site.title}
        subtitle={site.tagline}
        actions={
          <AuthorRow
            copyText={lead?.raw ?? site.url}
            shareTitle={site.title}
            star={{ href: site.url, repo: site.name, stars: site.stars }}
            next={comp ? { href: "/companies/", label: "Browse companies" } : listed[0] ? { href: docHref(listed[0].slug), label: "Start reading" } : undefined}
          />
        }
      />
      <section className="grid grid-cols-2 border-b border-line md:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className={`px-5 py-6 md:px-10 ${i % 2 ? "border-l border-line" : ""} ${i === 2 ? "md:border-l" : ""} ${i > 1 ? "border-t border-line md:border-t-0" : ""}`}>
            <p className={`${monoLabel} text-faint`}>{s.label}</p>
            <p className={`mt-1.5 flex items-center gap-2 text-[28px] font-semibold tracking-[-0.03em] ${s.accent ? "text-primary" : "text-foreground"}`}>
              {s.accent && <Star className="size-5 fill-current" />}
              {s.value}
            </p>
          </div>
        ))}
      </section>
      <SourceBar />
      <ContentWithToc toc={toc.length ? toc : [{ id: "top", text: site.title }]} fits={<StarAside />}>
        <div id="top" />
        {listed.length > 0 && (
          <>
            <div className="prose-ah"><h2 id="guides" className="!mt-0">Guides</h2><p>Everything in the repo, one page each.</p></div>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {listed.map((d, i) => (
                <Link key={d.file} href={docHref(d.slug)} className="group relative flex items-start gap-3 overflow-hidden rounded-lg border border-line bg-white/[0.015] p-3.5 transition hover:border-accent-line hover:bg-white/[0.03]">
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-md bg-white/[0.04] font-mono text-[11px] text-primary ring-1 ring-white/10">{String(i + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13.5px] font-medium text-foreground">{d.title}</span>
                    <span className="mt-1 flex items-center gap-3 font-mono text-[11px] text-faint">
                      {d.links > 0 && <span className="flex items-center gap-1"><Link2 className="size-3" />{d.links}</span>}
                      <span className="flex items-center gap-1"><FileText className="size-3" />{d.minutes} min</span>
                    </span>
                  </span>
                  <ArrowRight className="mt-1 size-3.5 shrink-0 text-faint opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                </Link>
              ))}
            </div>
          </>
        )}
        {drive.length > 0 && (
          <>
            <div className="prose-ah">
              <h2 id="drive" className={listed.length ? "" : "!mt-0"}>Drive library</h2>
              <p><span className="chip">{driveTotal} PDFs</span> from the shared Google Drive: company-wise LeetCode sheets, DSA notes, patterns, DP and interview guides. Every card opens the file in Drive.</p>
            </div>
            <div className="mt-4"><DriveGrid files={featured} /></div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/drive/" className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-[13px] font-medium text-primary-foreground shadow-[0_0_0_1px_var(--primary),0_6px_20px_-8px_var(--accent-line)] hover:bg-[var(--accent-fill-hover)]">
                Browse all {driveTotal} files <ArrowRight className="size-3.5" />
              </Link>
              {drive.map((d) => <FolderButton key={d.id} href={d.url} label={d.title} />)}
            </div>
          </>
        )}
        {comp && (
          <>
            <div className="prose-ah">
              <h2 id="companies" className={listed.length ? "" : "!mt-0"}>Company-wise questions</h2>
              <p>
                The most frequently asked LeetCode questions at <span className="chip">{comp.companies.length} companies</span>, ranked by how often they come up, with what&apos;s been asked in the last three months flagged. Search your target company.
              </p>
            </div>
            <div className="mt-4"><CompanySearch companies={comp.companies.map((c) => ({ name: c.name, slug: c.slug, total: c.total, recent: c.recent }))} /></div>
            <p className="mt-2.5 text-[12px] text-fg-muted">
              Data: <a className="text-primary hover:underline" href={`https://github.com/${comp.source}`}>{comp.source}</a>, community-reported. Updated {formatDate(comp.updated)}.
            </p>
          </>
        )}
        {lead && (
          <div className={`prose-ah ${listed.length || comp ? "mt-12 border-t border-line pt-2" : ""}`}>
            <h2 id="readme" className={listed.length || comp ? "" : "!mt-0"}>{lead === site.readme ? "README" : lead.title}</h2>
            <div dangerouslySetInnerHTML={{ __html: lead.html }} />
          </div>
        )}
        {listed[0] && <NextCard d={listed[0]} />}
      </ContentWithToc>
    </Shell>
  );
}

export function GuidePage({ doc }: { doc: Doc }) {
  const site = getSite();
  const guides = site.docs.filter((d) => d.slug);
  const i = guides.indexOf(doc);
  const next = guides[i + 1];
  return (
    <Shell current={doc.slug}>
      <PageHeader
        meta={<MetaLine index={i + 1} total={guides.length} parts={[site.title, `${doc.minutes} min read`, ...(doc.links ? [`${doc.links} links`] : [])]} />}
        icon={<RepoTile name={site.name} size={44} />}
        title={doc.title}
        subtitle={`Part of ${site.title}. ${site.tagline}`}
        actions={<AuthorRow copyText={doc.raw} shareTitle={`${doc.title} | ${site.title}`} star={{ href: site.url, repo: site.name, stars: site.stars }} next={next ? { href: docHref(next.slug), label: next.title } : undefined} />}
      />
      <SourceBar doc={doc} />
      <ContentWithToc toc={doc.headings.length ? doc.headings : [{ id: "top", text: doc.title }]} fits={<StarAside />}>
        <div id="top" />
        <div className="prose-ah"><div dangerouslySetInnerHTML={{ __html: doc.html }} /></div>
        {next && <NextCard d={next} />}
      </ContentWithToc>
    </Shell>
  );
}

