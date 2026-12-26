import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "Find out why customers can’t find your business";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", background: "#0b3b2c", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72 }}>
      <div style={{ fontSize: 36 }}>{site.name}</div>
      <div style={{ fontSize: 82, lineHeight: 1.05, letterSpacing: -2, maxWidth: 980 }}>Find out why customers can’t find your business.</div>
      <div style={{ display: "flex" }}><div style={{ background: "#ffe27a", color: "#0b3b2c", fontSize: 34, padding: "10px 18px" }}>Free website inspection</div></div>
    </div>,
    size,
  );
}
