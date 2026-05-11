/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/healthz/route
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { NextResponse } from "next/server";

/** Lightweight probe for load balancers / Render health checks (no DB). */
export function GET() {
  return NextResponse.json({ ok: true });
}
