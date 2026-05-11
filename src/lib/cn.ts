/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module lib/cn
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

export function cn(...classes: Array<string | false | null | undefined | 0 | 0n | "">) {
  return classes.filter(Boolean).join(" ");
}
