import { ImageResponse } from "next/og";
import { hero, site } from "@/lib/content";

export const alt = `${site.name}, ${site.role} at ${site.company}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          background: "linear-gradient(140deg, #12332a, #0e1614 60%)",
          color: "#dfece6",
        }}
      >
        <div style={{ display: "flex", fontSize: 88, fontWeight: 700, color: "#2ee59d" }}>{site.name}</div>
        <div style={{ display: "flex", fontSize: 40, marginTop: 14, color: "#ffb454" }}>
          {`${site.role} @ ${site.company}`}
        </div>
        <div style={{ display: "flex", fontSize: 36, marginTop: 44, lineHeight: 1.4 }}>{hero.intro}</div>
      </div>
    ),
    size,
  );
}
