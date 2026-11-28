import { readFile } from "fs/promises";
import path from "path";
import { ImageResponse } from "next/og";

export const dynamic = "force-static";

// Картинка-превью для ссылок в мессенджерах и соцсетях (1200×630)
export async function GET() {
  const logo = await readFile(path.join(process.cwd(), "public", "logo.svg"));
  const logoSrc = `data:image/svg+xml;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #030b19 0%, #0a1b35 60%, #062a52 100%)",
          color: "#f5f8ff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={120} height={120} alt="" />
          <div style={{ display: "flex", fontSize: 84, fontWeight: 700, letterSpacing: "2px" }}>
            ITSUPPORT<span style={{ color: "#00c8ff" }}>24</span>
          </div>
        </div>
        <div style={{ marginTop: "48px", fontSize: 52, fontWeight: 700 }}>
          IT-аутсорсинг для бизнеса
        </div>
        <div style={{ marginTop: "20px", fontSize: 34, color: "#a6b4c8" }}>
          Обслуживание компьютеров, серверов и сетей · Алматы
        </div>
        <div style={{ marginTop: "48px", fontSize: 36, color: "#00c8ff" }}>itsupport24.kz</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
