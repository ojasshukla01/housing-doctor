/**
 * @fileoverview Resolve LibSQL `file:` or remote URL and optional auth token from environment.
 * @module lib/sqlite-env
 * Housing Doctor — proprietary application source
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import fs from "node:fs";
import path from "node:path";

/** LibSQL URL: `file:...` (local), `libsql://...` (Turso), or set `SQLITE_PATH` for default `./data/app.db`. */
export function resolveLibsqlUrl(): { url: string; authToken?: string } {
  const trimmed = process.env.SQLITE_URL?.trim();
  const authToken = process.env.SQLITE_AUTH_TOKEN?.trim() || undefined;
  if (trimmed) {
    return { url: trimmed, authToken };
  }
  const rel = process.env.SQLITE_PATH?.trim() || "./data/app.db";
  const abs = path.resolve(process.cwd(), rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  const url = `file:${abs.replace(/\\/g, "/")}`;
  return { url, authToken };
}
