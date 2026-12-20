import { ImageResponse } from "next/og";
import { accent, getSite } from "@/lib/repos";
import { Glyph } from "@/lib/icon-paths";

export const dynamic = "force-static";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  const name = getSite().name;
  return new ImageResponse(
    (
      <div style={{ width: 64, height: 64, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 15, background: "linear-gradient(180deg,#1d1e22,#0b0b0d)", border: "2px solid #2a2b30" }}>
        <Glyph name={name} size={34} color={accent()} stroke={2.4} />
      </div>
    ),
    size,
  );
}
