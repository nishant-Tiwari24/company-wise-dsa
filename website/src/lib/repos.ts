import fs from "node:fs";
import path from "node:path";
import { Marked, type Tokens } from "marked";

export const OWNER = "nishant-Tiwari24";
export const GH = `https://github.com/${OWNER}`;
/** Prepared by scripts/prepare.mjs from this repo's own Markdown (the repo root, one level up). */
const CONTENT = path.join(process.cwd(), ".data", "content");
const SITE_CONFIG = JSON.parse(fs.readFileSync(path.join(process.cwd(), "site.json"), "utf8")) as { repo: string };

/** Which repo this build is the website for (one site per repo). */
export const SITE_REPO = process.env.SITE_REPO ?? SITE_CONFIG.repo;

/** Each site gets its own accent so they feel like separate products. */
export const ACCENTS: Record<string, string> = {
  "company-wise-dsa": "#c6ff3d",
  "coding-resources": "#5eead4",
  "company-wise-projects": "#fdba74",
  "skills-for-hackathon": "#c4b5fd",
  roadmap: "#7dd3fc",
  "paypal-series": "#f9a8d4",
  "government-internships-2025": "#fde047",
};
export const accent = (name = SITE_REPO) => ACCENTS[name] ?? "#c6ff3d";

/** Where each site lives once deployed (placeholders until the domains are chosen). */
export const siteUrl = (name: string) => `https://nishant-${name}.vercel.app`;

type RepoMeta = { name: string; description: string; stars: number; forks: number; branch: string; pushed: string; files: string[] };
const META: RepoMeta[] = JSON.parse(fs.readFileSync(path.join(CONTENT, "repos.json"), "utf8"));

export type Section = { id: string; title: string; blurb: string; repos: string[] };

/** How the library is organised, in the order a student needs it. */
export const SECTIONS: Section[] = [
  { id: "placements", title: "Placements", blurb: "Company-wise questions and a timetable for product companies.", repos: ["company-wise-dsa", "paypal-series"] },
  { id: "roadmaps", title: "Roadmaps", blurb: "Month-by-month plans from your first line of code to your first offer.", repos: ["coding-resources", "roadmap"] },
  { id: "projects", title: "Projects & Hackathons", blurb: "Resume projects per company, and how to build fast and win.", repos: ["company-wise-projects", "skills-for-hackathon"] },
  { id: "internships", title: "Internships", blurb: "Open government internships with stipends and deadlines.", repos: ["government-internships-2025"] },
];

const REPO_INFO: Record<string, { title: string; tagline: string }> = {
  "company-wise-dsa": { title: "Company-wise DSA", tagline: "DSA questions by company, pattern tricks, HR contacts and internship calendars." },
  "coding-resources": { title: "Coding Resources", tagline: "A month-by-month roadmap for CS students, with free resources for every step." },
  "company-wise-projects": { title: "Company-wise Projects", tagline: "Project ideas tailored to the exact company you're applying to." },
  "skills-for-hackathon": { title: "Skills for Hackathons", tagline: "The skills, tools, project ideas and timetables to build fast and win." },
  roadmap: { title: "Roadmaps", tagline: "Roadmaps for AI/ML, cybersecurity, remote jobs, comebacks and more." },
  "paypal-series": { title: "PayPal Series", tagline: "A 30-day, hour-by-hour plan for cracking PayPal and other product companies." },
  "government-internships-2025": { title: "Government Internships", tagline: "Open government internships in India: stipends, eligibility and deadlines." },
};

/** Readable titles for files whose names or headings don't say what they are. */
const DOC_TITLES: Record<string, string> = {
  "company-wise-dsa/README.md": "Company-wise DSA questions",
  "company-wise-dsa/Best-Resume-Projects.md": "Best resume projects, levelled up",
  "company-wise-dsa/cgpa-company.md": "Companies by CGPA cut-off",
  "company-wise-dsa/logic-building.md": "3-month logic-building roadmap",
  "coding-resources/README.md": "The 4-year CS roadmap",
  "coding-resources/ai-frequency-comm.md": "AI communication with GGWave",
  "coding-resources/backend.md": "Backend development roadmap",
  "coding-resources/beginners-guide.md": "Beginner's guide to coding",
  "coding-resources/confusion.md": "Choosing your development path",
  "coding-resources/consistency-guide.md": "Staying consistent",
  "coding-resources/Cybersecurity.md": "6-month cybersecurity roadmap",
  "coding-resources/dsa-vs-dev.md": "2-year DSA + development plan",
  "coding-resources/full-stack.md": "6-month full-stack roadmap",
  "coding-resources/hackathon-guide.md": "Hackathon guide",
  "coding-resources/javascript.md": "JavaScript roadmap",
  "coding-resources/linkedin.md": "LinkedIn growth plan",
  "coding-resources/money-hacks.md": "Earning while you study",
  "coding-resources/placement.md": "Company hiring timelines",
  "coding-resources/scholarships.md": "Certifications & scholarships",
  "coding-resources/strategy.md": "LeetCode strategy",
  "coding-resources/youtube.md": "Web development skills",
  "company-wise-projects/README.md": "Projects by company",
  "company-wise-projects/30DAYS.md": "30-day advanced coder plan",
  "company-wise-projects/Hackathon.md": "Winning hackathon projects",
  "skills-for-hackathon/README.md": "Hackathon tech stack",
  "skills-for-hackathon/Hackathons.md": "Hackathons with prizes",
  "skills-for-hackathon/ML-Project.md": "ML project proposal",
  "skills-for-hackathon/Project.md": "Project interview questions",
  "skills-for-hackathon/Projects.md": "Project ideas, fully specced",
  "skills-for-hackathon/Timetable.md": "Timetables for DSA & hackathons",
  "skills-for-hackathon/mk.md": "DSA problems by company",
  "roadmap/README.md": "About these roadmaps",
  "roadmap/2029.md": "Skills for 2029",
  "roadmap/AIML-Roadmap.md": "AI/ML + GenAI roadmap",
  "roadmap/Coding-For-Beginners.md": "3-month coding foundation",
  "roadmap/Cybersecurity.md": "6-month cybersecurity roadmap",
  "roadmap/Remote-jobs.md": "Landing a remote job",
  "roadmap/Tech agency.md": "Starting a tech agency",
  "roadmap/comeback.md": "The comeback plan",
  "paypal-series/timetable-plan.md": "30-day preparation plan",
  "government-internships-2025/Internship-Calendar-2027.md": "Internship calendar 2027",
  "government-internships-2025/August.md": "August 2025 list (archive)",
};

export type Heading = { id: string; text: string };
export type Doc = {
  repo: string;
  file: string;
  slug: string;
  title: string;
  excerpt: string;
  html: string;
  headings: Heading[];
  raw: string;
  minutes: number;
  links: number;
  sourceUrl: string;
};
export type Repo = RepoMeta & { title: string; tagline: string; section: Section; url: string; docs: Doc[]; readme: Doc | null };

export const slugify = (s: string) =>
  s.toLowerCase().replace(/<[^>]+>/g, "").replace(/[`*_]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const fileSlug = (f: string) => slugify(f.replace(/\.md$/i, "")) || "doc";

function render(markdown: string, repo: RepoMeta, file: string, slugFor: (f: string) => string | null) {
  const headings: Heading[] = [];
  const used = new Map<string, number>();
  const marked = new Marked({ gfm: true, breaks: false });
  const dir = path.posix.dirname(file);
  marked.use({
    renderer: {
      heading({ tokens, depth }: Tokens.Heading) {
        const text = this.parser.parseInline(tokens);
        const plain = text.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
        let id = slugify(plain) || "section";
        const n = used.get(id) ?? 0;
        used.set(id, n + 1);
        if (n) id = `${id}-${n}`;
        if (depth <= 3 && plain && headings.length < 40) headings.push({ id, text: plain.replace(/^[^\w₹]+/u, "").slice(0, 60) });
        const level = Math.max(2, Math.min(depth + 1, 4));
        return `<h${level} id="${id}"><a href="#${id}">${text}</a></h${level}>`;
      },
      link({ href, tokens }: Tokens.Link) {
        const text = this.parser.parseInline(tokens);
        let url = href;
        const own = `https://nishant-${SITE_REPO}.vercel.app`;
        if (url.startsWith(own)) url = url.slice(own.length) || "/";
        else if (!/^[a-z]+:|^#/i.test(href)) {
          const target = path.posix.normalize(path.posix.join(dir, decodeURI(href)));
          const internal = slugFor(target);
          url = internal ?? `${GH}/${repo.name}/blob/${repo.branch}/${target}`;
        }
        const ext = /^https?:/.test(url) ? ' rel="noopener" target="_blank"' : "";
        return `<a href="${url}"${ext}>${text}</a>`;
      },
      image({ href, text }: Tokens.Image) {
        const url = /^[a-z]+:/i.test(href) ? href : `https://raw.githubusercontent.com/${OWNER}/${repo.name}/${repo.branch}/${path.posix.join(dir, href)}`;
        return `<img src="${url}" alt="${text}" loading="lazy" />`;
      },
      table(token: Tokens.Table) {
        const cell = (c: Tokens.TableCell) => this.parser.parseInline(c.tokens);
        const plain = (h: string) => h.replace(/<[^>]+>/g, "").replace(/[*_]/g, "").trim();
        const heads = token.header.map(cell);
        // Time-based tables (Month / Week / Day / Phase / Step…) render as a step-by-step flow.
        if (/^(month|months|week|weeks|day|days|phase|step|stage|year|time|duration|timeline|level|sprint)\b/i.test(plain(heads[0])) && token.rows.length >= 2) {
          type Step = { when: string; blocks: string[][] };
          const steps: Step[] = [];
          for (const r of token.rows) {
            const cells = r.map(cell);
            const fields = cells.slice(1).map((v, i) => [plain(heads[i + 1] ?? ""), v]).filter(([, v]) => plain(v));
            if (!plain(cells[0]) && steps.length) steps[steps.length - 1].blocks.push(...fields);
            else steps.push({ when: cells[0], blocks: fields });
          }
          const unit = plain(heads[0]);
          const items = steps.map((st, i) => {
            const [first, ...rest] = st.blocks;
            const title = first ? `<p class="flow-title">${first[1]}</p>` : "";
            const dl = rest.map(([k, v]) => `<div class="flow-field"><span class="flow-k">${k}</span><div class="flow-v">${v.replace(/(<br\s*\/?>)?\s*-\s+/g, "<br>• ").replace(/^<br>/, "")}</div></div>`).join("");
            const when = /^\s*[\d–\-\s]+\s*$/.test(plain(st.when)) ? `${unit.replace(/s$/i, "")} ${plain(st.when)}` : st.when;
            return `<li class="flow-step"><span class="flow-node">${i + 1}</span><div class="flow-card"><span class="flow-when">${when}</span>${title}${dl}</div></li>`;
          }).join("");
          return `<ol class="flow" aria-label="${unit} by ${unit} plan">${items}</ol>`;
        }
        // wrap wide tables so they scroll instead of breaking the layout
        const head = heads.map((h) => `<th>${h}</th>`).join("");
        const body = token.rows.map((r) => `<tr>${r.map((c) => `<td>${cell(c)}</td>`).join("")}</tr>`).join("");
        return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
      },
    },
  });
  // bare URLs on their own ("Label: https://…") become links via gfm autolinks
  const html = marked.parse(markdown) as string;
  return { html, headings };
}

function excerptOf(md: string) {
  const line = md
    .split("\n")
    .map((l) => l.trim())
    .find((l) => l && !/^[#|<>\-*`{]|^\d+\.|^---|https?:/.test(l) && l.length > 40);
  return line ? line.replace(/[*_`]/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").slice(0, 160) : "";
}


// ---------- rich link cards (Google Drive / Sheets / big resource links shown as images) ----------
const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const cleanLabel = (t: string) => t.replace(/[*_`#]/g, "").replace(/^[\s🔗📄📘📚➡️👉-]+/u, "").replace(/\s*(link|id)?\s*:?\s*$/i, "").trim();

function cardKind(url: string) {
  if (/drive\.google\.com\/file\/d\//.test(url)) return "file";
  if (/drive\.google\.com\/drive\/folders\//.test(url)) return "folder";
  if (/docs\.google\.com\/spreadsheets/.test(url)) return "sheet";
  if (/docs\.google\.com\/document/.test(url)) return "doc";
  return "link";
}

const ICON: Record<string, string> = {
  folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  sheet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M10 9v12"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
  file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
};
const KIND_LABEL: Record<string, string> = { folder: "Google Drive folder", sheet: "Google Sheet", doc: "Google Doc", file: "Google Drive file", link: "" };

function card(label: string, url: string) {
  const kind = cardKind(url);
  const host = (() => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return ""; } })();
  const id = url.match(/\/d\/([\w-]{20,})/)?.[1];
  const thumb = kind === "file" && id ? `<img src="https://drive.google.com/thumbnail?id=${id}&sz=w800" alt="" loading="lazy" onerror="this.remove()"/>` : "";
  return `<a class="rcard rcard-${kind}" href="${esc(url)}" target="_blank" rel="noopener">
<span class="rcard-art">${thumb}<span class="rcard-grid"></span><span class="rcard-icon">${ICON[kind]}</span></span>
<span class="rcard-body"><span class="rcard-title">${esc(label)}</span><span class="rcard-meta">${KIND_LABEL[kind] || esc(host)}<span class="rcard-open">Open ↗</span></span></span></a>`;
}

/** Turns "Label: https://…" lines and lone Drive/Sheets links into a grid of preview cards. */
function linkCards(md: string) {
  const lines = md.split("\n");
  const out: string[] = [];
  let batch: string[] = [];
  const flush = () => { if (batch.length) { out.push(`\n<div class="rcards">${batch.join("")}</div>\n`); batch = []; } };
  for (const line of lines) {
    const t = line.trim();
    if (/^<br\s*\/?>$/i.test(t) && batch.length) continue;
    // Label: https://url
    let m = t.match(/^([^|[\]()]{3,80}?)\s*[:=-]\s*(https?:\/\/\S+?)\s*(<br\s*\/?>)?$/i);
    if (m && !/^https?:/.test(m[1])) { batch.push(card(cleanLabel(m[1]), m[2])); continue; }
    // * 🔗 [Label](drive-or-sheet url)   /   ### Label: [Click Here](drive url)
    m = t.match(/^(?:[*-]\s*)?(?:#+\s*)?([^[]*?)\[([^\]]+)\]\((https?:\/\/(?:drive|docs)\.google\.com[^)]+)\)\s*$/);
    if (m) {
      const label = cleanLabel(/^click here$/i.test(m[2].trim()) ? m[1] : m[2]) || cleanLabel(m[1]);
      batch.push(card(label, m[3]));
      continue;
    }
    flush();
    out.push(line);
  }
  flush();
  return out.join("\n");
}

/** company-wise-dsa's README points every company at one shared folder; send each row to that company's page. */
const SHARED_FOLDER = "1NlbJI1MAfb4UfL5h5AoaeO6-UlA3hF22";
const COMPANY_ALIAS: Record<string, string> = { facebook: "meta", twitter: "x", walmart: "walmart-labs" };
function companyLinks(md: string) {
  const known = new Set(getCompanies().companies.map((c) => c.slug));
  return md.replace(/^\|\s*([^|]+?)\s*\|\s*\[([^\]]+)\]\(https:\/\/drive\.google\.com\/drive\/folders\/1NlbJI1MAfb4UfL5h5AoaeO6-UlA3hF22\)/gm, (all, name: string) => {
    let slug = slugify(name);
    slug = COMPANY_ALIAS[slug] ?? slug;
    if (!known.has(slug)) return all;
    const c = getCompanies().companies.find((x) => x.slug === slug)!;
    return `| ${name} | [${c.total} ${c.name} questions →](/companies/${slug}/)`;
  });
}

/** Repo-only parts of a README (banner, badges, star graph, generated index) don't belong on the site. */
const forSite = (md: string) =>
  md.replace(/<!-- site:hide -->[\s\S]*?<!-- \/site:hide -->\n?/g, "").replace(/<!-- generated:start -->[\s\S]*?<!-- generated:end -->\n?/g, "");

let cache: Repo[] | null = null;

export function getRepos(): Repo[] {
  if (cache) return cache;
  const order = SECTIONS.flatMap((s) => s.repos);
  cache = order
    .map((name) => META.find((m) => m.name === name))
    .filter((m): m is RepoMeta => !!m && fs.existsSync(path.join(CONTENT, m.name)))
    .map((m) => {
      const all = fs.existsSync(path.join(CONTENT, m.name, "README.md")) && !m.files.includes("README.md") ? [...m.files, "README.md"] : m.files;
      const title = (f: string) => DOC_TITLES[`${m.name}/${f}`] ?? f;
      const archived = (f: string) => (/\(archive\)/i.test(title(f)) ? 1 : 0);
      const files = [...all].sort((a, b) => (a === "README.md" ? -1 : b === "README.md" ? 1 : archived(a) - archived(b) || title(a).localeCompare(title(b))));
      // a README that is only a title line isn't worth its own page
      const usable = files.filter((f) => forSite(fs.readFileSync(path.join(CONTENT, m.name, f), "utf8")).trim().length > 200);
      const slugs = new Map(usable.map((f) => [f, f === "README.md" ? "" : fileSlug(f)]));
      const slugFor = (f: string) => (slugs.has(f) ? `/${slugs.get(f) ? `${slugs.get(f)}/` : ""}` : null);
      const docs = usable.map((file) => {
        const raw = forSite(fs.readFileSync(path.join(CONTENT, m.name, file), "utf8"));
        let md = linkCards(raw);
        if (m.name === "company-wise-dsa" && SITE_REPO === "company-wise-dsa" && md.includes(SHARED_FOLDER)) md = companyLinks(md);
        const { html, headings } = render(md, m, file, slugFor);
        return {
          repo: m.name,
          file,
          slug: slugs.get(file)!,
          title: DOC_TITLES[`${m.name}/${file}`] ?? file.replace(/\.md$/i, "").replace(/[-_]/g, " "),
          excerpt: excerptOf(raw),
          html,
          headings,
          raw,
          minutes: Math.max(1, Math.round(raw.split(/\s+/).length / 220)),
          links: (raw.match(/https?:\/\//g) ?? []).length,
          sourceUrl: `${GH}/${m.name}/blob/${m.branch}/${encodeURI(file)}`,
        } satisfies Doc;
      });
      return {
        ...m,
        ...REPO_INFO[m.name],
        section: SECTIONS.find((s) => s.repos.includes(m.name))!,
        url: `${GH}/${m.name}`,
        docs,
        readme: docs.find((d) => d.file === "README.md") ?? null,
      };
    });
  return cache;
}

export const getRepo = (name: string) => getRepos().find((r) => r.name === name) ?? null;

/** The other repos in the family, for cross-links (only their stars are needed). */
export const getOthers = () =>
  META.filter((m) => m.name !== SITE_REPO && REPO_INFO[m.name])
    .map((m) => ({ name: m.name, stars: m.stars, ...REPO_INFO[m.name] }))
    .sort((a, b) => b.stars - a.stars);
export const totalStars = () => getRepos().reduce((n, r) => n + r.stars, 0);
export const compact = (n: number) => Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);
export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export const getSite = () => getRepo(SITE_REPO)!;

export type Company = {
  name: string;
  slug: string;
  total: number;
  recent: number;
  difficulty: Record<string, number>;
  topics: [string, number][];
  questions: [string, string, number, string, string, number][];
};
let companies: { source: string; updated: string; companies: Company[] } | null = null;
export function getCompanies() {
  if (!companies) companies = JSON.parse(fs.readFileSync(path.join(CONTENT, "_companies.json"), "utf8"));
  return companies!;
}
export const hasCompanies = () => SITE_REPO === "company-wise-dsa";
