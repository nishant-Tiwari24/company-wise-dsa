import { ArrowUpRight, FileSpreadsheet, FileText, FolderOpen } from "lucide-react";
import type { DriveFile } from "@/lib/drive";

const KIND: Record<DriveFile["kind"], string> = { pdf: "PDF", sheet: "Sheet", html: "Page", file: "File" };

/** A Drive file as a cover card: Drive's own thumbnail of the first page. */
export function DriveCard({ f }: { f: DriveFile }) {
  return (
    <a href={f.url} target="_blank" rel="noopener" className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white/[0.015] transition hover:-translate-y-0.5 hover:border-accent-line hover:bg-white/[0.035]">
      <span className="relative block aspect-[4/5] overflow-hidden border-b border-line bg-[linear-gradient(160deg,#17181b,#0d0d0f)]">
        <span className="absolute inset-0 grid place-items-center text-faint">
          {f.kind === "sheet" ? <FileSpreadsheet className="size-8" /> : <FileText className="size-8" />}
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={f.thumb} alt="" loading="lazy" referrerPolicy="no-referrer" className="relative size-full object-cover object-top transition duration-300 group-hover:scale-[1.03]" />
        <span className="absolute left-2 top-2 rounded bg-black/70 px-1.5 py-0.5 font-mono text-[10px] text-white/80 backdrop-blur">{KIND[f.kind]}</span>
      </span>
      <span className="flex flex-1 items-start justify-between gap-2 px-3 py-2.5">
        <span className="line-clamp-2 text-[12.5px] font-medium leading-snug text-foreground">{f.title}</span>
        <ArrowUpRight className="mt-0.5 size-3.5 shrink-0 text-faint transition group-hover:text-primary" />
      </span>
    </a>
  );
}

export function DriveGrid({ files }: { files: DriveFile[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
      {files.map((f) => <DriveCard key={f.id} f={f} />)}
    </div>
  );
}

export function FolderButton({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} target="_blank" rel="noopener" className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line-strong bg-white/[0.03] px-3 text-[13px] font-medium text-foreground transition-colors hover:border-accent-line hover:text-primary">
      <FolderOpen className="size-3.5" /> {label} <ArrowUpRight className="size-3" />
    </a>
  );
}
