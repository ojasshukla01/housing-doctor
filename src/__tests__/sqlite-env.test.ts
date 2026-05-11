/**
 * @fileoverview Vitest — LibSQL URL resolution from environment.
 * @module __tests__/sqlite-env.test
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { afterEach, describe, expect, it } from "vitest";
import { resolveLibsqlUrl } from "@/lib/sqlite-env";

describe("sqlite env / LibSQL URL", () => {
  const oldUrl = process.env.SQLITE_URL;
  const oldPath = process.env.SQLITE_PATH;
  const oldTok = process.env.SQLITE_AUTH_TOKEN;

  afterEach(() => {
    if (oldUrl === undefined) delete process.env.SQLITE_URL;
    else process.env.SQLITE_URL = oldUrl;
    if (oldPath === undefined) delete process.env.SQLITE_PATH;
    else process.env.SQLITE_PATH = oldPath;
    if (oldTok === undefined) delete process.env.SQLITE_AUTH_TOKEN;
    else process.env.SQLITE_AUTH_TOKEN = oldTok;
  });

  it("uses SQLITE_URL when set", () => {
    process.env.SQLITE_URL = "libsql://example.turso.io";
    process.env.SQLITE_AUTH_TOKEN = "t";
    const r = resolveLibsqlUrl();
    expect(r.url).toBe("libsql://example.turso.io");
    expect(r.authToken).toBe("t");
  });

  it("builds file URL from SQLITE_PATH when SQLITE_URL is unset", () => {
    delete process.env.SQLITE_URL;
    process.env.SQLITE_PATH = "./data/test-custom.db";
    const { url } = resolveLibsqlUrl();
    expect(url.startsWith("file:")).toBe(true);
    expect(url).toContain("test-custom.db");
  });
});
