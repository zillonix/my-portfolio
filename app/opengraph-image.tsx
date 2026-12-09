import { ImageResponse } from "next/og";
import { readFileSync } from "fs";
import { join } from "path";

export const runtime = "nodejs";
export const alt = "Zulhusni Irfan | Full-Stack Developer & AI Automation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  // Load font from Next.js's own bundled copy — zero external fetch,
  // works in both `next dev` and `next build` / static export.
  const fontPath = join(
    process.cwd(),
    "node_modules/next/dist/compiled/@vercel/og/Geist-Regular.ttf",
  );
  const fontData = readFileSync(fontPath);

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "flex-end",
          backgroundColor: "#090D16",
          padding: "72px 80px",
          fontFamily: "Geist",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* ── Ambient cyan glow — top-left ── */}
        <div
          style={{
            position: "absolute",
            top: -120,
            left: -120,
            width: 560,
            height: 560,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(6,182,212,0.22) 0%, transparent 70%)",
          }}
        />

        {/* ── Ambient emerald glow — bottom-right ── */}
        <div
          style={{
            position: "absolute",
            bottom: -100,
            right: -80,
            width: 480,
            height: 480,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(16,185,129,0.16) 0%, transparent 70%)",
          }}
        />

        {/* ── Indigo glow — mid-right ── */}
        <div
          style={{
            position: "absolute",
            top: 80,
            right: -60,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(99,102,241,0.14) 0%, transparent 70%)",
          }}
        />

        {/* ── Dot-grid accent strip (SVG pattern) ── */}
        <svg
          style={{ position: "absolute", inset: 0, width: 1200, height: 630, opacity: 0.18 }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#06B6D4" />
            </pattern>
          </defs>
          <rect width="1200" height="630" fill="url(#dots)" />
          {/* Fade mask: lighter in centre, transparent at edges */}
          <radialGradient id="fade" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#090D16" stopOpacity="0" />
            <stop offset="100%" stopColor="#090D16" stopOpacity="1" />
          </radialGradient>
          <rect width="1200" height="630" fill="url(#fade)" />
        </svg>

        {/* ── Crisp top border line ── */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 2,
            background:
              "linear-gradient(90deg, transparent 0%, #06B6D4 30%, #10B981 70%, transparent 100%)",
            opacity: 0.7,
          }}
        />

        {/* ── Main content — centred in the 600px safe zone ──
             WhatsApp square-crops the centre 630×630 of the 1200×630 banner
             (roughly x=285–915). Pinning the block at left=300, width=600
             keeps all text at least 15px inside that safe window.          ── */}
        <div
          style={{
            position: "absolute",
            left: 300,
            top: 0,
            width: 600,
            height: 630,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          {/* Status pill */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 36,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: "#06B6D4",
                boxShadow: "0 0 8px rgba(6,182,212,0.8)",
              }}
            />
            <span
              style={{
                fontFamily: "Geist",
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#06B6D4",
              }}
            >
              SYSTEM ONLINE // PORTFOLIO
            </span>
          </div>

          {/* Name */}
          <span
            style={{
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
              background: "linear-gradient(90deg, #FFFFFF 0%, #E2E8F0 60%, #94A3B8 100%)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Zulhusni Irfan
          </span>

          {/* Role subtitle */}
          <span
            style={{
              marginTop: 20,
              fontSize: 22,
              fontWeight: 400,
              color: "#94A3B8",
              letterSpacing: "0.01em",
              lineHeight: 1.5,
            }}
          >
            Full-Stack &amp; WordPress Developer{"\n"}AI Workflow Automation
          </span>
        </div>

        {/* ── Bottom row: domain + accent bar ── */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          {/* Domain tag */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              border: "1px solid rgba(6,182,212,0.35)",
              borderRadius: 8,
              padding: "8px 18px",
              backgroundColor: "rgba(6,182,212,0.08)",
            }}
          >
            <span
              style={{
                fontSize: 15,
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#06B6D4",
              }}
            >
              zulhusni.org
            </span>
          </div>

          {/* Stack pills */}
          <div style={{ display: "flex", gap: 8 }}>
            {["Laravel", "Next.js", "WordPress", "Make.com"].map((tech) => (
              <div
                key={tech}
                style={{
                  fontSize: 12,
                  fontWeight: 500,
                  letterSpacing: "0.08em",
                  color: "#64748B",
                  border: "1px solid rgba(100,116,139,0.3)",
                  borderRadius: 6,
                  padding: "5px 12px",
                  backgroundColor: "rgba(255,255,255,0.03)",
                }}
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Geist",
          data: fontData,
          style: "normal",
          weight: 400,
        },
      ],
    },
  );
}
