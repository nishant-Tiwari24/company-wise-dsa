import { ImageResponse } from "next/og";
import { accent, compact, getCompanies, getSite, hasCompanies } from "@/lib/repos";
import { Glyph } from "@/lib/icon-paths";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Free and open source resources by Nishant Tiwari";

export default function OG() {
  const site = getSite();
  const a = accent();
  const stat = hasCompanies() ? `${getCompanies().companies.length} companies · ${compact(getCompanies().companies.reduce((n, c) => n + c.total, 0))} questions` : `${site.docs.length} ${site.docs.length === 1 ? "guide" : "guides"} · free forever`;
  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, backgroundColor: "#0b0b0b", backgroundImage: `radial-gradient(circle at 0% 0%, ${a}38 0%, ${a}10 30%, transparent 60%)`, color: "#f4f3f1", fontFamily: "sans-serif", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 84, height: 84, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(180deg,#1d1e22,#0b0b0d)", border: "2px solid #2a2b30" }}>
            <Glyph name={site.name} size={44} color={a} />
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#f4f3f199", letterSpacing: 1 }}>github.com/nishant-Tiwari24/{site.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>{site.title}</div>
          <div style={{ display: "flex", fontSize: 34, color: "#f4f3f1b8", lineHeight: 1.3, maxWidth: 980 }}>{site.tagline}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 32, fontWeight: 700, color: a }}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill={a}><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7.1L12 17.3 5.8 21l1.6-7.1L2 9.2l7.1-.6z" /></svg>
            <span style={{ display: "flex" }}>{site.stars.toLocaleString("en-US")} stars</span>
            <span style={{ display: "flex", color: "#f4f3f166", fontWeight: 400 }}>· {stat}</span>
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#f4f3f199" }}>by Nishant Tiwari</div>
        </div>
      </div>
    ),
    size,
  );
}
