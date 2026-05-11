/**
 * @fileoverview Structured console logging with scope prefix; avoid PII and secrets.
 * @module lib/logger
 * Housing Doctor — proprietary application source
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

export type LogLevel = "debug" | "info" | "warn" | "error";

function formatMeta(meta?: Record<string, unknown>): string {
  if (!meta || Object.keys(meta).length === 0) return "";
  try {
    return ` ${JSON.stringify(meta)}`;
  } catch {
    return " [meta-not-serializable]";
  }
}

/**
 * Create a namespaced logger. Use only non-sensitive, high-level messages.
 * Example: log.info("invoice.create.ok", { invoiceIdPrefix: id.slice(0, 8) })
 */
export function createLogger(scope: string) {
  const prefix = `[housing-doctor:${scope}]`;

  const log = (level: LogLevel, message: string, meta?: Record<string, unknown>) => {
    const line = `${prefix} ${message}${formatMeta(meta)}`;
    switch (level) {
      case "debug":
        if (process.env.NODE_ENV !== "production") {
          console.debug(line);
        }
        break;
      case "info":
        console.info(line);
        break;
      case "warn":
        console.warn(line);
        break;
      case "error":
        console.error(line);
        break;
    }
  };

  return {
    debug: (message: string, meta?: Record<string, unknown>) => log("debug", message, meta),
    info: (message: string, meta?: Record<string, unknown>) => log("info", message, meta),
    warn: (message: string, meta?: Record<string, unknown>) => log("warn", message, meta),
    error: (message: string, meta?: Record<string, unknown>) => log("error", message, meta),
  };
}
