/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module lib/document-virus-policy
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

/**
 * Policy placeholder for document uploads. In production, run an async scanner
 * (e.g. ClamAV sidecar, cloud AV API) before marking scan_status = clean.
 */
export const DOCUMENT_VAULT_POLICY = {
  maxUploadBytes: 8 * 1024 * 1024,
  allowedMimeTypes: [
    "application/pdf",
    "image/jpeg",
    "image/png",
    "image/webp",
    "text/plain",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/msword",
  ] as const,
  /** Shown in UI for committee transparency */
  scanningNote:
    "Uploaded files are stored with metadata only until a virus/malware scan is wired (e.g. ClamAV or a cloud AV). Until then scan_status stays skipped or pending per deployment policy.",
} as const;
