/**
 * @fileoverview Per-isolate sliding-window rate limiter and client IP helper for HTTP requests.
 * @module lib/rate-limit
 * Housing Doctor — proprietary application source
 * SPDX-License-Identifier: LicenseRef-Proprietary
 *
 * For strict global limits in serverless, pair Upstash or another shared store
 * (see expert-help-rate-limit).
 */

type Bucket = { count: number; resetAt: number };

const store = new Map<string, Bucket>();
const MAX_ENTRIES = 10_000;

function prune(now: number) {
  if (store.size <= MAX_ENTRIES) return;
  for (const [key, bucket] of store) {
    if (now > bucket.resetAt) store.delete(key);
  }
}

export type RateLimitResult =
  | { ok: true }
  | { ok: false; retryAfterSeconds: number };

export function rateLimit(
  key: string,
  maxInWindow: number,
  windowMs: number,
  now: number = Date.now(),
): RateLimitResult {
  prune(now);
  const bucket = store.get(key);

  if (!bucket || now > bucket.resetAt) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true };
  }

  if (bucket.count >= maxInWindow) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((bucket.resetAt - now) / 1000),
    );
    return { ok: false, retryAfterSeconds };
  }

  bucket.count += 1;
  return { ok: true };
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}
