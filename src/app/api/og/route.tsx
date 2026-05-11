/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/api/og/route
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { ImageResponse } from "@vercel/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const title = searchParams.get("title");
    const subtitle = searchParams.get("subtitle");
    const eyebrow = searchParams.get("eyebrow") ?? "Housing Doctor";

    if (!title) {
      return new ImageResponse(
        (
          <div
            style={{
              height: "100%",
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#1e293b", // slate-800
              color: "#ffffff",
              fontFamily: "sans-serif",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#ffffff",
                padding: "20px 40px",
                borderRadius: "32px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
              }}
            >
              <h1 style={{ fontSize: 60, fontWeight: 900, color: "#0f172a" }}>
                Housing Doctor
              </h1>
            </div>
            <p style={{ fontSize: 30, marginTop: 40, color: "#94a3b8" }}>
              Clear guidance for co-operative housing societies
            </p>
          </div>
        ),
        {
          width: 1200,
          height: 630,
        }
      );
    }

    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "center",
            padding: "80px",
            backgroundColor: "#0f172a", // slate-950
            color: "#ffffff",
          }}
        >
          <div
            style={{
              display: "flex",
              background: "#3b82f6", // blue-500
              padding: "10px 20px",
              borderRadius: "100px",
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: "40px",
            }}
          >
            {eyebrow}
          </div>
          <h1
            style={{
              fontSize: 72,
              fontWeight: 900,
              lineHeight: 1.1,
              margin: 0,
              maxWidth: "1000px",
            }}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              style={{
                fontSize: 32,
                color: "#94a3b8", // slate-400
                lineHeight: 1.4,
                marginTop: "30px",
                maxWidth: "900px",
              }}
            >
              {subtitle}
            </p>
          )}
          <div
            style={{
              position: "absolute",
              bottom: "80px",
              display: "flex",
              alignItems: "center",
              gap: "20px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                background: "#ffffff",
                borderRadius: "16px",
              }}
            />
            <span style={{ fontSize: 32, fontWeight: 800 }}>Housing Doctor</span>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    );
  } catch {
    return new Response(`Failed to generate image`, {
      status: 500,
    });
  }
}
