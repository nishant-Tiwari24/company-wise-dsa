// Company-wise LeetCode questions for the company-wise-dsa site.
// Source: github.com/liquidslr/leetcode-company-wise-problems (community-reported, credited on every page).
import fs from "node:fs";
import path from "node:path";

const SRC = "liquidslr/leetcode-company-wise-problems";
const headers = { Accept: "application/vnd.github+json", "User-Agent": "openprep-sync" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
const repo = await (await fetch(`https://api.github.com/repos/${SRC}`, { headers })).json();
const tree = await (await fetch(`https://api.github.com/repos/${SRC}/git/trees/${repo.default_branch}`, { headers })).json();
const names = tree.tree.filter((t) => t.type === "tree" && !t.path.startsWith(".")).map((t) => t.path);

function parseCsv(text) {
  const rows = [];
  for (const line of text.trim().split("\n").slice(1)) {
    const cells = [];
    let cur = "", q = false;
    for (const ch of line) {
      if (ch === '"') q = !q;
      else if (ch === "," && !q) { cells.push(cur); cur = ""; }
      else cur += ch;
    }
    cells.push(cur);
    rows.push(cells.map((c) => c.trim()));
  }
  return rows;
}
const slugify = (s) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const raw = (c, f) => `https://raw.githubusercontent.com/${SRC}/${repo.default_branch}/${encodeURIComponent(c)}/${encodeURIComponent(f)}`;

const out = [];
const queue = [...names];
async function worker() {
  while (queue.length) {
    const name = queue.shift();
    const all = await fetch(raw(name, "5. All.csv"));
    if (!all.ok) continue;
    const recent = await fetch(raw(name, "2. Three Months.csv"));
    const recentSet = new Set(recent.ok ? parseCsv(await recent.text()).map((r) => r[1]) : []);
    const rows = parseCsv(await all.text()).filter((r) => r.length >= 6 && r[4]?.startsWith("http"));
    if (!rows.length) continue;
    const diff = { EASY: 0, MEDIUM: 0, HARD: 0 };
    const topics = {};
    for (const r of rows) {
      diff[r[0]] = (diff[r[0]] ?? 0) + 1;
      for (const t of r[5].split(",").map((s) => s.trim()).filter(Boolean)) topics[t] = (topics[t] ?? 0) + 1;
    }
    out.push({
      name,
      slug: slugify(name),
      total: rows.length,
      recent: recentSet.size,
      difficulty: diff,
      topics: Object.entries(topics).sort((a, b) => b[1] - a[1]).slice(0, 8),
      // top 100 by frequency: [title, difficulty, frequency, link, topics, askedInLast3Months]
      questions: rows.slice(0, 100).map((r) => [r[1], r[0][0], Math.round(Number(r[2]) * 10) / 10, r[4].replace("https://leetcode.com/problems/", ""), r[5], recentSet.has(r[1]) ? 1 : 0]),
    });
  }
}
await Promise.all(Array.from({ length: 12 }, worker));
out.sort((a, b) => b.total - a.total);
const dest = path.join(process.cwd(), ".data", "content", "_companies.json");
fs.mkdirSync(path.dirname(dest), { recursive: true });
fs.writeFileSync(dest, JSON.stringify({ source: SRC, updated: repo.pushed_at, companies: out }));
console.log(`${out.length} companies, ${(fs.statSync(dest).size / 1e6).toFixed(1)} MB`);
