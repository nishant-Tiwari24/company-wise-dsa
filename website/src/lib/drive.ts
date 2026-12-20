import fs from "node:fs";
import path from "node:path";
import { slugify } from "./repos";

type Node = { name: string; id?: string | null; folder?: string; items?: Node[] };
export type DriveFile = { id: string; title: string; kind: "pdf" | "sheet" | "html" | "file"; url: string; thumb: string; path: string[] };
export type DriveGroup = { title: string; slug: string; files: DriveFile[] };
export type DriveFolder = { id: string; title: string; blurb: string; url: string; groups: DriveGroup[]; count: number };

/** Paid textbooks stay in the Drive but are not featured on the public site. */
const SKIP = [/kleinberg/i, /karumanchi/i, /madeeasy/i, /made easy/i, /^intro_to_algorithms/i];

const FILE = path.join(process.cwd(), "drive.json");
export const hasDrive = () => fs.existsSync(FILE);

export function cleanTitle(name: string) {
  return name
    .normalize("NFKC")
    .replace(/\.(pdf|xlsx|html)$/i, "")
    .replace(/^copy of\s+/i, "")
    .replace(/\s*\(\d+\)\s*$/, "")
    .replace(/[_]+/g, " ")
    .replace(/\s*-\s*1$/, "")
    .replace(/🔥/gu, "")
    .replace(/\s{2,}/g, " ")
    .trim()
    .replace(/^./, (c) => c.toUpperCase());
}

function kindOf(name: string): DriveFile["kind"] {
  if (/\.pdf$/i.test(name)) return "pdf";
  if (/\.xlsx?$/i.test(name)) return "sheet";
  if (/\.html?$/i.test(name)) return "html";
  return "file";
}

function flatten(items: Node[], trail: string[] = []): DriveFile[] {
  return items.flatMap((n) => {
    if (n.items) return flatten(n.items, [...trail, n.name]);
    if (!n.id || SKIP.some((r) => r.test(n.name))) return [];
    return [{ id: n.id, title: cleanTitle(n.name), kind: kindOf(n.name), url: `https://drive.google.com/file/d/${n.id}/view`, thumb: `https://drive.google.com/thumbnail?id=${n.id}&sz=w480`, path: trail }];
  });
}

let cache: DriveFolder[] | null = null;
export function getDrive(): DriveFolder[] {
  if (cache) return cache;
  if (!hasDrive()) return (cache = []);
  const data = JSON.parse(fs.readFileSync(FILE, "utf8")) as { folders: { id: string; title: string; blurb: string; items: Node[] }[] };
  cache = data.folders.map((f) => {
    const files = flatten(f.items);
    // group by first sub-folder; loose files first
    const map = new Map<string, DriveFile[]>();
    for (const file of files) {
      const g = file.path.length ? file.path.join(" / ") : "";
      map.set(g, [...(map.get(g) ?? []), file]);
    }
    const groups = [...map.entries()]
      .sort(([a], [b]) => (a === "" ? -1 : b === "" ? 1 : a.localeCompare(b)))
      .map(([g, fs2]) => ({ title: g || (f.title.toLowerCase().includes("company") ? "Company sheets" : "Start here"), slug: slugify(g || "start-here"), files: fs2.sort((x, y) => x.title.localeCompare(y.title)) }));
    return { id: f.id, title: f.title, blurb: f.blurb, url: `https://drive.google.com/drive/folders/${f.id}`, groups, count: files.length };
  });
  return cache;
}

const ALIAS: Record<string, string> = { facebook: "meta", twitter: "x", "walmart-labs": "walmart-labs", walmart: "walmart-labs", "jp-morgan": "jpmorgan", linkedin: "linkedin" };

/** Drive PDFs that belong to a company (matched on the file name). */
export function driveFor(company: { slug: string; name: string }) {
  const seen = new Set<string>();
  const out: DriveFile[] = [];
  for (const f of getDrive().flatMap((d) => d.groups.flatMap((g) => g.files))) {
    if (seen.has(f.id)) continue;
    const t = f.title.toLowerCase();
    const head = slugify(t.split(/\s+-\s+|\s+(tagged|dsa|leetcode|part|interview|top|questions|sde|6 months|_)\b/)[0] ?? "");
    const mentions = new RegExp(`\\b${company.name.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(t);
    const key = ALIAS[head] ?? head;
    if (key === company.slug || mentions || (company.slug === "meta" && /facebook/.test(t)) || (company.slug === "x" && /twitter/.test(t))) {
      seen.add(f.id);
      out.push(f);
    }
  }
  return out;
}
