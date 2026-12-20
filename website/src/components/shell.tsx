import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2, FileText, FolderOpen, LayoutGrid, Menu, Star } from "lucide-react";
import { GH, compact, getCompanies, getOthers, getSite, hasCompanies, siteUrl } from "@/lib/repos";
import { GitHubMark, RepoTile, iconFor } from "./icons";
import { getDrive } from "@/lib/drive";
import { StarCount } from "./client";
import { createElement } from "react";

export const monoLabel = "font-mono text-[11px] uppercase tracking-[0.08em]";

export const btn = {
  base: "inline-flex h-8 items-center justify-center gap-1.5 rounded-md px-3 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]",
  primary: "bg-primary text-primary-foreground hover:bg-[var(--accent-fill-hover)] shadow-[0_0_0_1px_var(--primary),0_6px_20px_-8px_var(--accent-line)]",
  secondary: "border border-line-strong bg-white/[0.03] text-foreground hover:bg-white/[0.07] hover:border-white/20",
  ghost: "text-fg-muted hover:text-foreground hover:bg-white/[0.05]",
};

export const docHref = (slug: string) => `/${slug ? `${slug}/` : ""}`;

function Announcement() {
  const site = getSite();
  return (
    <div className="flex h-9 items-center justify-center gap-2.5 overflow-hidden border-b border-line px-4 text-[13px]">
      <span className="inline-flex items-center gap-1 rounded border border-accent-line bg-accent-wash px-1.5 py-px font-mono text-[10px] font-medium text-primary">
        <Star className="size-2.5 fill-current" /> <StarCount repo={site.name} initial={site.stars} className="tabular-nums" />
      </span>
      <a href={site.url} className="group inline-flex min-w-0 items-center gap-1.5 text-body hover:text-foreground">
        <span className="truncate">Free and open source. If it helps you, star it on GitHub</span>
        <ArrowRight className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
      </a>
    </div>
  );
}

function Header() {
  const site = getSite();
  const guides = site.docs.filter((d) => d.slug);
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-line bg-background/80 px-4 backdrop-blur-xl md:px-6">
      <div className="flex items-center gap-6">
        <Link href="/" className="flex items-center gap-2.5">
          <RepoTile name={site.name} size={26} />
          <span className="text-[15px] font-semibold tracking-[-0.02em]">{site.title}</span>
        </Link>
        <nav className="hidden items-center gap-1 sm:flex">
          {guides.length > 0 && <Link href="/#guides" className={`${btn.base} ${btn.ghost}`}>Guides</Link>}
          {getDrive().length > 0 && <Link href="/drive/" className={`${btn.base} ${btn.ghost}`}>Drive</Link>}
          {hasCompanies() && <Link href="/companies/" className={`${btn.base} ${btn.ghost}`}>Companies</Link>}
          <a href={`${GH}?tab=repositories`} className={`${btn.base} ${btn.ghost}`}>More resources</a>
        </nav>
      </div>
      <div className="flex items-center gap-2">
        <MobileMenu />
        <a href={site.url} className={`${btn.base} ${btn.secondary}`}>
          <GitHubMark className="size-3.5" /> <span className="hidden md:inline">Star</span>
          <span className="ml-0.5 inline-flex items-center gap-1 rounded bg-white/[0.08] px-1.5 font-mono text-[11px] tabular-nums text-fg-muted">
            <Star className="size-2.5" /> <StarCount repo={site.name} initial={site.stars} className="" />
          </span>
        </a>
        <a href={`${site.url}/fork`} className={`${btn.base} ${btn.primary} hidden sm:inline-flex`}>
          Fork it
        </a>
      </div>
    </header>
  );
}

function MobileMenu() {
  const site = getSite();
  const guides = site.docs.filter((d) => d.slug);
  return (
    <details className="group relative lg:hidden">
      <summary aria-label="Menu" className={`${btn.base} ${btn.secondary} w-8 cursor-pointer list-none px-0 [&::-webkit-details-marker]:hidden`}>
        <Menu className="size-4" />
      </summary>
      <div className="fixed inset-x-0 top-[5.75rem] z-30 max-h-[calc(100vh-6rem)] overflow-y-auto border-y border-line bg-background/95 px-4 py-4 backdrop-blur-xl">
        <ul className="space-y-px">
          <li><Link href="/" className={`${row} ${rowIdle}`}><LayoutGrid className="size-3.5" /> Overview</Link></li>
          {getDrive().length > 0 && <li><Link href="/drive/" className={`${row} ${rowIdle}`}><FolderOpen className="size-3.5" /> Drive library</Link></li>}
          {hasCompanies() && <li><Link href="/companies/" className={`${row} ${rowIdle}`}><Building2 className="size-3.5" /> All companies</Link></li>}
          {guides.map((d, i) => (
            <li key={d.file}>
              <Link href={docHref(d.slug)} className={`${row} ${rowIdle}`}>
                <span className="w-4 shrink-0 font-mono text-[10.5px] text-faint">{i + 1}</span>
                <span className="truncate">{d.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

function SideLabel({ children }: { children: React.ReactNode }) {
  return <p className={`${monoLabel} mb-1.5 px-2 text-faint`}>{children}</p>;
}

const row = "flex items-center gap-2 rounded-md px-2 py-1.5 text-[13.5px] transition-colors";
const rowIdle = "text-fg-muted hover:bg-white/[0.04] hover:text-foreground";
const on = "bg-white/[0.06] text-foreground";

function Sidebar({ current }: { current?: string }) {
  const site = getSite();
  const guides = site.docs.filter((d) => d.slug);
  const others = getOthers();
  const top = hasCompanies() ? getCompanies().companies.slice(0, 12) : [];
  return (
    <aside className="hidden w-[264px] shrink-0 border-r border-line lg:block">
      <div className="sticky top-14 max-h-[calc(100vh-3.5rem)] overflow-y-auto px-3 py-6">
        <SideLabel>Explore</SideLabel>
        <ul className="mb-5 space-y-px">
          <li>
            <Link href="/" className={`${row} ${!current ? on : rowIdle}`}>
              <LayoutGrid className="size-3.5" /> Overview
            </Link>
          </li>
          {getDrive().length > 0 && (
            <li>
              <Link href="/drive/" className={`${row} ${current === "drive" ? on : rowIdle}`}>
                <FolderOpen className="size-3.5" /> Drive library
                <span className="ml-auto font-mono text-[10.5px] text-faint">{getDrive().reduce((n, d) => n + d.count, 0)}</span>
              </Link>
            </li>
          )}
          {hasCompanies() && (
            <li>
              <Link href="/companies/" className={`${row} ${current === "companies" ? on : rowIdle}`}>
                <Building2 className="size-3.5" /> All companies
                <span className="ml-auto font-mono text-[10.5px] text-faint">{getCompanies().companies.length}</span>
              </Link>
            </li>
          )}
        </ul>

        {guides.length > 0 && (
          <div className="mb-5">
            <SideLabel>Guides</SideLabel>
            <ul className="space-y-px">
              {guides.map((d, i) => {
                const active = current === d.slug;
                return (
                  <li key={d.file}>
                    <Link href={docHref(d.slug)} aria-current={active ? "page" : undefined} className={`${row} relative text-[13px] ${active ? on : rowIdle}`}>
                      {active && <span className="absolute bottom-1.5 left-0 top-1.5 w-0.5 rounded-full bg-primary" />}
                      <span className="w-4 shrink-0 font-mono text-[10.5px] text-faint">{i + 1}</span>
                      <span className="truncate">{d.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {top.length > 0 && (
          <div className="mb-5">
            <SideLabel>Top companies</SideLabel>
            <ul className="space-y-px">
              {top.map((c) => (
                <li key={c.slug}>
                  <Link href={`/companies/${c.slug}/`} className={`${row} text-[13px] ${current === `c:${c.slug}` ? on : rowIdle}`}>
                    <span className="truncate">{c.name}</span>
                    <span className="ml-auto font-mono text-[10.5px] tabular-nums text-faint">{c.total}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div>
          <SideLabel>More free resources</SideLabel>
          <ul className="space-y-px">
            {others.map((r) => (
              <li key={r.name}>
                <a href={siteUrl(r.name)} className={`${row} text-[13px] ${rowIdle}`}>
                  {createElement(iconFor(r.name), { className: "size-3.5 shrink-0" })}
                  <span className="truncate">{r.title}</span>
                  <span className="ml-auto flex items-center gap-1 font-mono text-[10.5px] tabular-nums text-faint">
                    <Star className="size-2.5" />{compact(r.stars)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}

export function Shell({ current, children }: { current?: string; children: React.ReactNode }) {
  const site = getSite();
  return (
    <div className="min-h-screen bg-frame">
      <div className="mx-auto max-w-[1440px] border-x border-line bg-background">
        <Announcement />
        <Header />
        <div className="flex">
          <Sidebar current={current} />
          <div className="min-w-0 flex-1">{children}</div>
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-6 py-5 text-[13px] text-fg-muted">
          <div className="flex items-center gap-2.5">
            <RepoTile name={site.name} size={18} />
            <p>Free and open source. Built by <a className="text-foreground hover:underline" href={GH}>Nishant Tiwari</a>.</p>
          </div>
          <p className="flex flex-wrap gap-4">
            <a className="inline-flex items-center gap-1 hover:text-foreground" href={site.url}><FileText className="size-3" /> Source</a>
            <a className="hover:text-foreground" href={`${site.url}/issues`}>Suggest a resource</a>
            <a className="inline-flex items-center gap-0.5 hover:text-foreground" href={`${GH}/cracked`}>Try cracked <ArrowUpRight className="size-3" /></a>
          </p>
        </footer>
      </div>
    </div>
  );
}
