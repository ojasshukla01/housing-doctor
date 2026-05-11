/**
 * @fileoverview Expert-help request rate limiting (Upstash Redis or in-memory fallback).
 * @module lib/expert-help-rate-limit
 * Housing Doctor — proprietary application source
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import {
  type RateLimitResult,
  clientIp,
  rateLimit as memoryRateLimit,
} from "@/lib/rate-limit";

const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 10;

let upstash: Ratelimit | null | undefined;

function getUpstashLimiter(): Ratelimit | null {
  if (upstash !== undefined) return upstash;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    upstash = null;
    return null;
  }
  upstash = new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(RATE_MAX, `${RATE_WINDOW_MS / 1000} s`),
    analytics: false,
    prefix: "housing-doctor:expert-help",
  });
  return upstash;
}

/**
 * Distributed limit when Upstash env is set; otherwise in-memory per isolate.
 */
export async function rateLimitExpertHelpRequest(
  request: Request,
): Promise<RateLimitResult> {
  const ip = clientIp(request);
  const limiter = getUpstashLimiter();
  if (limiter) {
    const { success, reset, pending } = await limiter.limit(ip);
    void pending;
    if (!success) {
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((reset - Date.now()) / 1000),
      );
      return { ok: false, retryAfterSeconds };
    }
    return { ok: true };
  }
  return memoryRateLimit(`expert-help:${ip}`, RATE_MAX, RATE_WINDOW_MS);
}
