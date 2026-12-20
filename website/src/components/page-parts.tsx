import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { CopyPageButton, ShareButton, StarCount, Toc } from "./client";
import { btn, monoLabel } from "./shell";

export function MetaLine({ index, total, parts }: { index?: number; total?: number; parts: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 font-mono text-[12px] text-fg-muted">
      {index !== undefined && total !== undefined && (
        <span className="rounded border border-line-strong bg-white/[0.03] px-1.5 py-px text-foreground tabular-nums">
          {String(index).padStart(2, "0")}/{total}
        </span>
      )}
      {parts.map((p, i) => (
        <span key={p} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden="true" className="text-faint">/</span>}
          {p}
        </span>
      ))}
    </div>
  );
}

export function PageHeader({ meta, icon, title, subtitle, actions }: {
  meta: React.ReactNode;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  actions: React.ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-line px-5 pb-8 pt-10 md:px-10">
      {/* soft brand glow behind the title */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-32 size-[420px] rounded-full bg-[radial-gradient(closest-side,var(--accent-wash),transparent)]" />
      <div className="relative">
        {meta}
        <h1 className="mt-4 flex items-center gap-3.5 text-[clamp(1.75rem,1.2rem+1.6vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
          {icon}
          <span>{title}</span>
        </h1>
        <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-fg-muted">{subtitle}</p>
        {actions}
      </div>
    </header>
  );
}

export function AuthorRow({ copyText, shareTitle, star, next }: {
  copyText: string;
  shareTitle: string;
  star: { href: string; repo?: string; stars: number };
  next?: { href: string; label?: string };
}) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2.5">
        <a href="https://github.com/nishant-Tiwari24" className="flex items-center gap-2 text-[13px] font-medium text-foreground">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://github.com/nishant-Tiwari24.png?size=64" alt="" width={24} height={24} className="rounded-full ring-1 ring-white/15" />
          Nishant Tiwari
        </a>
        <span className="h-4 w-px bg-line-strong" aria-hidden="true" />
        <a href={star.href} className="group inline-flex h-7 items-center overflow-hidden rounded-md border border-accent-line text-[12.5px] font-medium">
          <span className="flex h-full items-center gap-1.5 bg-accent-wash px-2.5 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <Star className="size-3.5 fill-current" /> Star
          </span>
          <StarCount repo={star.repo} initial={star.stars} className="flex h-full items-center border-l border-accent-line px-2 font-mono text-[11.5px] tabular-nums text-foreground" />
        </a>
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        <CopyPageButton text={copyText} />
        <ShareButton title={shareTitle} />
        {next && (
          <Link href={next.href} className={`${btn.base} ${btn.secondary}`}>
            {next.label ?? "Next"} <ArrowRight className="size-3.5" />
          </Link>
        )}
      </div>
    </div>
  );
}

export function ContentWithToc({ toc, fits, children }: { toc: { id: string; text: string }[]; fits?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex">
      <article className="min-w-0 flex-1 px-5 py-9 md:px-10">
        <div className="max-w-[720px]">{children}</div>
      </article>
      <aside className="hidden w-[232px] shrink-0 border-l border-line xl:block">
        <div className="sticky top-14 px-5 py-9">
          <p className={`${monoLabel} mb-2.5 text-faint`}>On this page</p>
          <Toc items={toc} />
          {fits && <div className="mt-6 border-t border-line pt-5">{fits}</div>}
        </div>
      </aside>
    </div>
  );
}

