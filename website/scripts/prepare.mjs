// Runs before `next dev` / `next build`: gathers this repo's Markdown and the star counts the site shows.
// The site lives in <repo>/website, so the guides are the Markdown files one level up.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const cfg = JSON.parse(fs.readFileSync("site.json", "utf8"));
const ROOT = path.resolve("..");
const OUT = path.join(".data", "content");
const own = path.join(OUT, cfg.repo);
fs.rmSync(own, { recursive: true, force: true });
fs.mkdirSync(own, { recursive: true });

const files = fs.readdirSync(ROOT).filter((f) => /\.md$/i.test(f) && fs.statSync(path.join(ROOT, f)).isFile());
for (const f of files) fs.copyFileSync(path.join(ROOT, f), path.join(own, f));

// Star counts for this repo and its sister repos; fall back to site.json if the API is unavailable.
const headers = { Accept: "application/vnd.github+json", "User-Agent": "repo-website" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
let pushed = new Date().toISOString();
try {
  pushed = execFileSync("git", ["log", "-1", "--format=%cI"], { cwd: ROOT }).toString().trim() || pushed;
} catch {}
const meta = [];
for (const fb of cfg.family) {
  let m = { ...fb };
  try {
    const r = await fetch(`https://api.github.com/repos/${cfg.owner}/${fb.name}`, { headers, signal: AbortSignal.timeout(8000) });
    if (r.ok) {
      const d = await r.json();
      m = { ...m, stars: d.stargazers_count, forks: d.forks_count, branch: d.default_branch, pushed: d.pushed_at };
    }
  } catch {}
  if (fb.name === cfg.repo) m = { ...m, files, pushed: m.pushed ?? pushed };
  meta.push({ description: "", forks: 0, branch: "main", pushed, files: [], ...m });
}
fs.writeFileSync(path.join(OUT, "repos.json"), JSON.stringify(meta, null, 2));
console.log(`prepared ${files.length} guides for ${cfg.repo}`);

// The company-wise-dsa site also has a page per company (data downloaded, never committed).
if (cfg.companies) {
  const dest = path.join(OUT, "_companies.json");
  const fresh = fs.existsSync(dest) && Date.now() - fs.statSync(dest).mtimeMs < 24 * 3600e3;
  if (!fresh) execFileSync("node", ["scripts/sync-companies.mjs"], { stdio: "inherit" });
}

// Shared Google Drive folders, listed so the site can show every file as a cover card.
if (cfg.drive) execFileSync("node", ["scripts/sync-drive.mjs"], { stdio: "inherit" });
