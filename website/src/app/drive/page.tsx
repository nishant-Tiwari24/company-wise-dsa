import type { Metadata } from "next";
import { FolderOpen } from "lucide-react";
import { getDrive } from "@/lib/drive";
import { getSite } from "@/lib/repos";
import { Shell, monoLabel } from "@/components/shell";
import { AuthorRow, ContentWithToc, MetaLine, PageHeader } from "@/components/page-parts";
import { DriveGrid, FolderButton } from "@/components/drive";

export const metadata: Metadata = { title: "Drive library", description: "Every PDF from the shared Google Drive folders: company-wise LeetCode sheets, DSA notes, patterns, DP and interview guides." };

export default function DrivePage() {
  const site = getSite();
  const drive = getDrive();
  const total = drive.reduce((n, d) => n + d.count, 0);
  const toc = drive.flatMap((d) => [{ id: `f-${d.id}`, text: d.title }, ...d.groups.map((g) => ({ id: `g-${d.id}-${g.slug}`, text: `· ${g.title}` }))]);
  return (
    <Shell current="drive">
      <PageHeader
        meta={<MetaLine parts={[`${total} files`, `${drive.length} folders`, "Google Drive"]} />}
        icon={<span className="inline-grid size-11 place-items-center rounded-[11px] bg-white/[0.04] text-primary ring-1 ring-white/10"><FolderOpen className="size-5" /></span>}
        title="Drive library"
        subtitle="Every file from the shared Google Drive folders, with its cover: company-wise LeetCode sheets, DSA notes, patterns, dynamic programming and interview guides. Click any card to open it in Drive."
        actions={<AuthorRow copyText={drive.map((d) => `${d.title}: ${d.url}`).join("\n")} shareTitle="Drive library" star={{ href: site.url, repo: site.name, stars: site.stars }} />}
      />
      <section className="flex flex-wrap gap-2 border-b border-line px-5 py-4 md:px-10">
        {drive.map((d) => <FolderButton key={d.id} href={d.url} label={`Open “${d.title}” in Drive`} />)}
      </section>
      <ContentWithToc toc={toc}>
        {drive.map((d, di) => (
          <section key={d.id} className={di ? "mt-14" : ""}>
            <h2 id={`f-${d.id}`} className="scroll-mt-20 text-[1.375rem] font-semibold tracking-[-0.025em] text-foreground">{d.title}</h2>
            <p className="mt-1.5 text-[14px] text-fg-muted">{d.blurb} <span className="font-mono text-[12px] text-faint">· {d.count} files</span></p>
            {d.groups.map((g) => (
              <div key={g.slug} className="mt-7">
                <p id={`g-${d.id}-${g.slug}`} className={`${monoLabel} mb-3 scroll-mt-20 text-faint`}>{g.title} · {g.files.length}</p>
                <DriveGrid files={g.files} />
              </div>
            ))}
          </section>
        ))}
      </ContentWithToc>
    </Shell>
  );
}
