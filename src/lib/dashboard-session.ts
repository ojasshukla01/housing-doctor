/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module lib/dashboard-session
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

import type { DashboardSession } from "./dashboard-types";

export const DASHBOARD_COOKIE = "hd_dashboard";
export const DASHBOARD_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

export type { DashboardSession };

type CookiePayload = {
  memberId?: unknown;
  email?: unknown;
  role?: unknown;
  societyId?: unknown;
  contextSocietyId?: unknown;
};

function getSecret(): string {
  const s = process.env.DASHBOARD_SESSION_SECRET;
  if (s?.length) return s;
  if (process.env.NODE_ENV !== "production") {
    return "dev-insecure-dashboard-secret-change-me";
  }
  throw new Error("DASHBOARD_SESSION_SECRET is required in production");
}

export function signDashboardSession(session: DashboardSession): string {
  const secret = getSecret();
  const payload = Buffer.from(JSON.stringify(session), "utf8").toString(
    "base64url",
  );
  const sig = createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifyDashboardSession(token: string): DashboardSession | null {
  const secret = getSecret();
  const lastDot = token.lastIndexOf(".");
  if (lastDot <= 0) return null;
  const payload = token.slice(0, lastDot);
  const sig = token.slice(lastDot + 1);
  const expected = createHmac("sha256", secret).update(payload).digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return null;
  try {
    if (!timingSafeEqual(sigBuf, expBuf)) return null;
  } catch {
    return null;
  }

  let raw: unknown;
  try {
    raw = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  } catch {
    return null;
  }

  if (!raw || typeof raw !== "object") return null;
  const o = raw as CookiePayload;
  const memberId = typeof o.memberId === "string" ? o.memberId : null;
  const email = typeof o.email === "string" ? o.email : null;
  const role = typeof o.role === "string" ? o.role : null;
  const societyId = typeof o.societyId === "string" ? o.societyId : null;
  const contextSocietyId =
    typeof o.contextSocietyId === "string" ? o.contextSocietyId : null;

  if (!memberId || !email || !role || !societyId || !contextSocietyId) {
    return null;
  }

  return { memberId, email, role, societyId, contextSocietyId };
}

export async function readDashboardSession(): Promise<DashboardSession | null> {
  const jar = await cookies();
  const token = jar.get(DASHBOARD_COOKIE)?.value;
  if (!token) return null;
  return verifyDashboardSession(token);
}

export async function writeDashboardSession(
  session: DashboardSession,
): Promise<void> {
  const jar = await cookies();
  jar.set(DASHBOARD_COOKIE, signDashboardSession(session), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: DASHBOARD_MAX_AGE_SECONDS,
    path: "/",
  });
}

export async function destroyDashboardSession(): Promise<void> {
  const jar = await cookies();
  jar.set(DASHBOARD_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 0,
    path: "/",
  });
}
