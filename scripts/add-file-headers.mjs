// Prepend standard SPDX file header to src/**/*.ts and src/**/*.tsx that lack @fileoverview.
// Usage: node scripts/add-file-headers.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const srcDir = path.join(repoRoot, "src");

function headerForModule(moduleId) {
  return `/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module ${moduleId}
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

`;
}

function* walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      yield* walk(p);
    } else if (/\.(tsx?)$/.test(ent.name)) {
      yield p;
    }
  }
}

function moduleIdFromPath(absPath) {
  let rel = path.relative(srcDir, absPath);
  rel = rel.replace(/\\/g, "/").replace(/\.(tsx?)$/, "");
  return rel;
}

let updated = 0;
for (const file of walk(srcDir)) {
  const text = fs.readFileSync(file, "utf8");
  if (text.includes("@fileoverview")) continue;
  const mod = moduleIdFromPath(file);
  fs.writeFileSync(file, headerForModule(mod) + text, "utf8");
  updated += 1;
  console.error(file);
}

console.error(`Updated ${updated} file(s).`);
