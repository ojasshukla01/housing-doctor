/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module lib/vault-paths
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import fs from "node:fs";
import path from "node:path";

const VAULT_DIR = path.join(process.cwd(), "data", "vault");

export function ensureVaultBaseDir(): void {
  fs.mkdirSync(VAULT_DIR, { recursive: true });
}

export function societyVaultDir(societyId: string): string {
  ensureVaultBaseDir();
  const dir = path.join(VAULT_DIR, societyId);
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

export function resolveVaultAbsolutePath(storagePath: string): string | null {
  if (storagePath.includes("..") || path.isAbsolute(storagePath)) {
    return null;
  }
  const abs = path.join(VAULT_DIR, storagePath);
  if (!abs.startsWith(VAULT_DIR)) return null;
  return abs;
}

export function relativeVaultPath(societyId: string, storedFileName: string): string {
  return path.posix.join(societyId, storedFileName);
}
