// Lists the shared Google Drive folders (public "anyone with the link") into drive.json.
// The site shows every file as a card with Drive's own cover thumbnail.
import fs from "node:fs";

const cfg = JSON.parse(fs.readFileSync("site.json", "utf8"));
const unescape = (t) => t.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");

async function list(id, depth = 0) {
  const r = await fetch(`https://drive.google.com/embeddedfolderview?id=${id}`, { headers: { "User-Agent": "Mozilla/5.0" }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`folder ${id}: ${r.status}`);
  const html = await r.text();
  const out = [];
  for (const m of html.matchAll(/<a href="(https:\/\/drive\.google\.com\/[^"]+)"[^>]*>[\s\S]*?<div class="flip-entry-title">([\s\S]*?)<\/div>/g)) {
    const name = unescape(m[2]).trim();
    const folder = m[1].match(/\/folders\/([\w-]+)/)?.[1];
    if (folder) out.push({ name, folder, items: depth < 3 ? await list(folder, depth + 1) : [] });
    else out.push({ name, id: m[1].match(/\/d\/([\w-]+)/)?.[1] ?? null });
  }
  return out;
}

try {
  const folders = [];
  for (const f of cfg.drive) folders.push({ ...f, items: await list(f.id) });
  fs.writeFileSync("drive.json", JSON.stringify({ updated: new Date().toISOString(), folders }, null, 1) + "\n");
  console.log(`drive: ${folders.map((f) => `${f.title} ${JSON.stringify(f.items).match(/"id"/g)?.length ?? 0}`).join(", ")}`);
} catch (e) {
  console.warn(`drive: kept the existing drive.json (${e.message})`);
}
