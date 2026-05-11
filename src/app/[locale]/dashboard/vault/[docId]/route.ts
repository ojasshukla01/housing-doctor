/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/[locale]/dashboard/vault/[docId]/route
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { and, eq } from "drizzle-orm";
import { readFile } from "node:fs/promises";
import { NextResponse } from "next/server";

import { db } from "@/db";
import { societyDocuments } from "@/db/schema";
import { getWorkspaceAccess } from "@/lib/dashboard-authz";
import { readDashboardSession } from "@/lib/dashboard-session";
import { getLocale, isLocale } from "@/lib/i18n";
import { resolveVaultAbsolutePath } from "@/lib/vault-paths";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  context: { params: Promise<{ locale: string; docId: string }> },
) {
  const { locale: localeParam, docId } = await context.params;
  if (!isLocale(localeParam)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const locale = getLocale(localeParam);

  const session = await readDashboardSession();
  if (!session) {
    return NextResponse.redirect(new URL(`/${locale}/dashboard/login`, request.url));
  }

  if (!getWorkspaceAccess(session.role).canViewVault) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let doc: typeof societyDocuments.$inferSelect | undefined;
  try {
    const [row] = await db
      .select()
      .from(societyDocuments)
      .where(
        and(
          eq(societyDocuments.id, docId),
          eq(societyDocuments.societyId, session.contextSocietyId),
        ),
      )
      .limit(1);
    doc = row;
  } catch (err) {
    console.error("[vault download]", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }

  if (!doc) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const abs = resolveVaultAbsolutePath(doc.storagePath);
  if (!abs) {
    return NextResponse.json({ error: "Invalid storage path" }, { status: 400 });
  }

  let body: Buffer;
  try {
    body = await readFile(abs);
  } catch (err) {
    console.error("[vault download] read", err);
    return NextResponse.json({ error: "File missing" }, { status: 404 });
  }

  const asciiSafeFileName =
    doc.fileName.replace(/[^\x20-\x7E]+/g, "_").replace(/["\\]/g, "") || "document";

  const url = new URL(request.url);
  const wantInline = url.searchParams.get("inline") === "1";
  const canInline =
    doc.mimeType.startsWith("image/") || doc.mimeType === "application/pdf";
  const disposition =
    wantInline && canInline
      ? `inline; filename="${asciiSafeFileName}"`
      : `attachment; filename="${asciiSafeFileName}"`;

  return new NextResponse(new Uint8Array(body), {
    status: 200,
    headers: {
      "Content-Type": doc.mimeType,
      "Content-Disposition": disposition,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
