import { createElement } from "react";
import { BookMarked, BriefcaseBusiness, CalendarClock, Code2, FolderKanban, Landmark, Map as MapIcon, Trophy, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  "company-wise-dsa": Code2,
  "coding-resources": MapIcon,
  "company-wise-projects": FolderKanban,
  "skills-for-hackathon": Trophy,
  roadmap: BriefcaseBusiness,
  "paypal-series": CalendarClock,
  "government-internships-2025": Landmark,
};

export const iconFor = (name: string) => ICONS[name] ?? BookMarked;

const tile = (size: number) => ({
  width: size,
  height: size,
  borderRadius: size * 0.24,
  background: "linear-gradient(180deg, #1a1c1f 0%, #0c0c0e 100%)",
  boxShadow: "inset 0 1px 0 #ffffff14, 0 8px 24px -10px var(--accent-line)",
});

/** Site mark: lime book on a dark rounded tile. */
export function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <span aria-hidden="true" className="inline-grid shrink-0 place-items-center ring-1 ring-white/10" style={tile(size)}>
      <BookMarked style={{ width: size * 0.52, height: size * 0.52 }} strokeWidth={2.2} color="var(--primary)" />
    </span>
  );
}

/** Repo icon in the same style: dark tile, lime glyph. */
export function RepoTile({ name, size = 48 }: { name: string; size?: number }) {
  return (
    <span aria-hidden="true" className="inline-grid shrink-0 place-items-center ring-1 ring-white/10" style={tile(size)}>
      {createElement(iconFor(name), { style: { width: size * 0.48, height: size * 0.48 }, strokeWidth: 2.2, color: "var(--primary)" })}
    </span>
  );
}

export function GitHubMark({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
    </svg>
  );
}
