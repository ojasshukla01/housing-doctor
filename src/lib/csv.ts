/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module lib/csv
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

/** RFC-style CSV field escaping for UTF-8 exports. */
export function escapeCsvField(value: string): string {
  if (/[",\r\n]/.test(value)) {
    return `"${value.replaceAll('"', '""')}"`;
  }
  return value;
}

export function csvRow(fields: string[]): string {
  return `${fields.map(escapeCsvField).join(",")}\n`;
}
