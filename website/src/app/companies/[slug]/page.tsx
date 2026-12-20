import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { formatDate, getCompanies, getSite, hasCompanies } from "@/lib/repos";
import { Shell, btn, monoLabel } from "@/components/shell";
import { AuthorRow, MetaLine, PageHeader } from "@/components/page-parts";
import { QuestionTable } from "@/components/companies";
import { DriveGrid } from "@/components/drive";
import { driveFor } from "@/lib/drive";

export const dynamicParams = false;

export function generateStaticParams() {
  return hasCompanies() ? getCompanies().companies.map((c) => ({ slug: c.slug })) : [];
}

type P = { params: Promise<{ slug: string }> };
const find = async (p: P["params"]) => {
  const { slug } = await p;
  return getCompanies().companies.find((c) => c.slug === slug);
};

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const c = await find(params);
  if (!c) return {};
  return {
    title: `${c.name} LeetCode questions`,
    description: `The ${Math.min(100, c.total)} most frequently asked ${c.name} coding interview questions on LeetCode, ranked by frequency, with recent questions flagged.`,
    alternates: { canonical: `companies/${c.slug}/` },
  };
}

export default async function CompanyPage({ params }: P) {
  const c = await find(params);
  if (!c) notFound();
  const site = getSite();
  const { source, updated } = getCompanies();
  const pdfs = driveFor(c);
  const d = { E: c.difficulty.EASY ?? 0, M: c.difficulty.MEDIUM ?? 0, H: c.difficulty.HARD ?? 0 };
  const sum = d.E + d.M + d.H || 1;
  return (
    <Shell current={`c:${c.slug}`}>
      <PageHeader
        meta={<MetaLine parts={[`${c.total} questions`, `${c.recent} in the last 3 months`, `Data updated ${formatDate(updated)}`]} />}
        icon={<span className="inline-grid size-11 place-items-center rounded-[11px] bg-white/[0.04] text-[20px] font-semibold text-primary ring-1 ring-white/10">{c.name[0].toUpperCase()}</span>}
        title={`${c.name} interview questions`}
        subtitle={`The ${Math.min(100, c.total)} LeetCode questions ${c.name} asks most often, ranked by frequency. Flame marks questions reported in the last three months.`}
        actions={<AuthorRow copyText={c.questions.map((q, i) => `${i + 1}. ${q[0]} (${q[1]}) https://leetcode.com/problems/${q[3]}/`).join("\n")} shareTitle={`${c.name} LeetCode questions`} star={{ href: site.url, repo: site.name, stars: site.stars }} />}
      />
      <section className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 md:px-10">
        <p className="text-[13px] text-fg-muted">Every question opens straight on LeetCode. Solve it there, come back for the next one.</p>
        <div className="flex flex-wrap gap-2">
          <a href={`https://leetcode.com/problems/${c.questions[0][3]}/`} target="_blank" rel="noopener" className={`${btn.base} ${btn.secondary}`}>
            Start with #1: {c.questions[0][0]} <ArrowUpRight className="size-3.5" />
          </a>
          <a href={`https://leetcode.com/company/${c.slug}/`} target="_blank" rel="noopener" className={`${btn.base} ${btn.primary}`}>
            Open {c.name} on LeetCode <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </section>
      <section className="grid gap-6 border-b border-line px-5 py-6 md:grid-cols-2 md:px-10">
        <div>
          <p className={`${monoLabel} mb-2.5 text-faint`}>Difficulty mix</p>
          <div className="flex h-2.5 overflow-hidden rounded-full bg-white/[0.05]">
            <div className="bg-[#58da98]" style={{ width: `${(d.E / sum) * 100}%` }} />
            <div className="bg-[#f5c451]" style={{ width: `${(d.M / sum) * 100}%` }} />
            <div className="bg-[#fd736d]" style={{ width: `${(d.H / sum) * 100}%` }} />
          </div>
          <div className="mt-2.5 flex gap-4 font-mono text-[11.5px] text-fg-muted">
            <span><span className="text-[#58da98]">●</span> Easy {d.E}</span>
            <span><span className="text-[#f5c451]">●</span> Medium {d.M}</span>
            <span><span className="text-[#fd736d]">●</span> Hard {d.H}</span>
          </div>
        </div>
        <div>
          <p className={`${monoLabel} mb-2.5 text-faint`}>Topics it leans on</p>
          <div className="flex flex-wrap gap-1.5">
            {c.topics.map(([t, n]) => (
              <span key={t} className="rounded-md border border-line-strong bg-white/[0.03] px-2 py-0.5 text-[12px] text-foreground">
                {t} <span className="font-mono text-[10.5px] text-faint">{n}</span>
              </span>
            ))}
          </div>
        </div>
      </section>
      {pdfs.length > 0 && (
        <section className="border-b border-line px-5 py-7 md:px-10">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <p className={`${monoLabel} text-faint`}>{c.name} PDF sheets from the Drive · {pdfs.length}</p>
            <Link href="/drive/" className="text-[12.5px] text-fg-muted hover:text-primary">Full Drive library →</Link>
          </div>
          <DriveGrid files={pdfs} />
        </section>
      )}
      <div className="px-5 py-8 md:px-10">
        <QuestionTable questions={c.questions} />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[12px] text-fg-muted">
          <p>Data: <a className="text-primary hover:underline" href={`https://github.com/${source}/tree/main/${encodeURIComponent(c.name)}`}>{source}</a>, community-reported, never &ldquo;leaked&rdquo;.</p>
          <Link href="/companies/" className="inline-flex items-center gap-1 hover:text-primary"><ArrowLeft className="size-3" /> All companies</Link>
        </div>
      </div>
    </Shell>
  );
}
