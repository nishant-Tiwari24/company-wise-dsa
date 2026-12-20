"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Flame, Search } from "lucide-react";

type Lite = { name: string; slug: string; total: number; recent: number };

export function CompanySearch({ companies, limit = 24 }: { companies: Lite[]; limit?: number }) {
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? companies.filter((c) => c.name.toLowerCase().includes(s)) : companies;
  }, [q, companies]);
  const shown = q ? list.slice(0, 60) : list.slice(0, limit);
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white/[0.015]">
      <label className="flex items-center gap-2.5 border-b border-line px-3.5 py-2.5 focus-within:border-accent-line">
        <Search className="size-4 text-faint" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={`Search ${companies.length} companies: Google, Amazon, Flipkart…`}
          className="min-w-0 flex-1 bg-transparent text-[14px] text-foreground outline-none placeholder:text-faint"
        />
        {q && <span className="font-mono text-[11px] text-faint">{list.length} found</span>}
      </label>
      <ul className="grid sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((c) => (
          <li key={c.slug} className="border-b border-line sm:[&:nth-child(odd)]:border-r xl:[&:nth-child(odd)]:border-r-0 xl:[&:not(:nth-child(3n))]:border-r">
            <Link href={`/companies/${c.slug}/`} className="group flex items-center gap-2.5 px-3.5 py-2.5 transition-colors hover:bg-white/[0.04]">
              <span className="grid size-7 shrink-0 place-items-center rounded-md bg-white/[0.05] text-[12px] font-semibold uppercase text-foreground ring-1 ring-white/10 group-hover:text-primary group-hover:ring-accent-line">
                {c.name[0]}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13.5px] text-foreground">{c.name}</span>
                <span className="font-mono text-[11px] text-faint">
                  {c.total} questions{c.recent > 0 && <span className="text-primary"> · {c.recent} recent</span>}
                </span>
              </span>
              <ArrowRight className="size-3.5 shrink-0 text-faint opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>
      {!q && list.length > limit && (
        <Link href="/companies/" className="flex items-center justify-center gap-1.5 py-3 text-[13px] text-fg-muted hover:text-primary">
          See all {list.length} companies <ArrowRight className="size-3.5" />
        </Link>
      )}
      {q && list.length === 0 && <p className="px-3.5 py-6 text-center text-[13px] text-fg-muted">No company called &ldquo;{q}&rdquo; yet.</p>}
    </div>
  );
}

const DIFF: Record<string, { label: string; cls: string }> = {
  E: { label: "Easy", cls: "text-[#58da98] bg-[#58da98]/10 ring-[#58da98]/25" },
  M: { label: "Medium", cls: "text-[#f5c451] bg-[#f5c451]/10 ring-[#f5c451]/25" },
  H: { label: "Hard", cls: "text-[#fd736d] bg-[#fd736d]/10 ring-[#fd736d]/25" },
};

export function QuestionTable({ questions }: { questions: [string, string, number, string, string, number][] }) {
  const [diff, setDiff] = useState<string>("all");
  const [recent, setRecent] = useState(false);
  const rows = questions.filter((q) => (diff === "all" || q[1] === diff) && (!recent || q[5]));
  const tab = (active: boolean) =>
    `h-7 rounded-md px-2.5 text-[12.5px] font-medium transition-colors ${active ? "bg-white/[0.08] text-foreground ring-1 ring-white/15" : "text-fg-muted hover:text-foreground"}`;
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-1.5">
        {[["all", "All"], ["E", "Easy"], ["M", "Medium"], ["H", "Hard"]].map(([k, l]) => (
          <button key={k} type="button" className={tab(diff === k)} onClick={() => setDiff(k)}>{l}</button>
        ))}
        <span className="mx-1 h-4 w-px bg-line-strong" />
        <button type="button" className={`${tab(recent)} inline-flex items-center gap-1`} onClick={() => setRecent(!recent)}>
          <Flame className="size-3.5 text-primary" /> Asked in last 3 months
        </button>
        <span className="ml-auto font-mono text-[11px] text-faint">{rows.length} shown</span>
      </div>
      <div className="overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-[720px] text-left text-[13px]">
          <thead className="border-b border-line bg-white/[0.02] font-mono text-[10.5px] uppercase tracking-[0.06em] text-faint">
            <tr>
              <th className="w-10 px-3 py-2 font-normal">#</th>
              <th className="px-3 py-2 font-normal">Question</th>
              <th className="px-3 py-2 font-normal">Level</th>
              <th className="w-36 px-3 py-2 font-normal">Frequency</th>
              <th className="px-3 py-2 font-normal">Topics</th>
              <th className="px-3 py-2 font-normal"><span className="sr-only">Solve</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((q) => (
              <tr key={q[3]} className="transition-colors hover:bg-white/[0.025]">
                <td className="px-3 py-2.5 font-mono text-[11.5px] text-faint">{questions.indexOf(q) + 1}</td>
                <td className="px-3 py-2.5">
                  <a href={`https://leetcode.com/problems/${q[3]}/`} target="_blank" rel="noopener" className="font-medium text-foreground hover:text-primary">{q[0]}</a>
                  {q[5] === 1 && <Flame className="ml-1.5 inline size-3 text-primary" aria-label="asked recently" />}
                </td>
                <td className="px-3 py-2.5">
                  <span className={`rounded px-1.5 py-0.5 text-[11px] font-medium ring-1 ${DIFF[q[1]]?.cls}`}>{DIFF[q[1]]?.label}</span>
                </td>
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]"><div className="h-full rounded-full bg-primary/80" style={{ width: `${Math.max(3, q[2])}%` }} /></div>
                    <span className="w-8 text-right font-mono text-[11px] tabular-nums text-fg-muted">{Math.round(q[2])}</span>
                  </div>
                </td>
                <td className="max-w-[220px] truncate px-3 py-2.5 text-[12px] text-fg-muted" title={q[4]}>{q[4]}</td>
                <td className="px-3 py-2 text-right">
                  <a
                    href={`https://leetcode.com/problems/${q[3]}/`}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex h-7 items-center gap-1 whitespace-nowrap rounded-md border border-line-strong bg-white/[0.03] px-2.5 text-[12px] font-medium text-foreground transition-colors hover:border-accent-line hover:bg-primary hover:text-primary-foreground"
                  >
                    Solve <ArrowUpRight className="size-3" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
