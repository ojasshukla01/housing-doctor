/**
 * @fileoverview Vitest — in-memory rate limiter behavior.
 * @module __tests__/rate-limit.test
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { describe, expect, it } from "vitest";
import { rateLimit } from "@/lib/rate-limit";

describe("rateLimit", () => {
  const t0 = 1_700_000_000_000;

  it("allows requests under the cap", () => {
    const key = `under-${crypto.randomUUID()}`;
    expect(rateLimit(key, 3, 60_000, t0)).toEqual({ ok: true });
    expect(rateLimit(key, 3, 60_000, t0 + 1000)).toEqual({ ok: true });
    expect(rateLimit(key, 3, 60_000, t0 + 2000)).toEqual({ ok: true });
  });

  it("blocks when the cap is exceeded", () => {
    const key = `cap-${Math.random()}`;
    const windowMs = 60_000;
    expect(rateLimit(key, 2, windowMs, t0)).toEqual({ ok: true });
    expect(rateLimit(key, 2, windowMs, t0 + 1)).toEqual({ ok: true });
    const denied = rateLimit(key, 2, windowMs, t0 + 2);
    expect(denied.ok).toBe(false);
    if (!denied.ok) {
      expect(denied.retryAfterSeconds).toBeGreaterThan(0);
    }
  });

  it("resets after the window passes", () => {
    const key = `reset-${Math.random()}`;
    const windowMs = 60_000;
    expect(rateLimit(key, 1, windowMs, t0)).toEqual({ ok: true });
    expect(rateLimit(key, 1, windowMs, t0 + 1000).ok).toBe(false);
    expect(rateLimit(key, 1, windowMs, t0 + windowMs + 1)).toEqual({
      ok: true,
    });
  });
});
