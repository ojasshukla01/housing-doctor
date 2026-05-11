/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/dashboard/workspace/WorkspaceVaultSection
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";

import { deleteVaultDocumentAction, registerVaultDocumentAction } from "@/app/actions/dashboard";
import { Button, LinkButton } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { FormField, TextInput } from "@/components/ui/FormField";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { dashboardWorkspaceCopy } from "@/content/platform";
import { DOCUMENT_VAULT_POLICY } from "@/lib/document-virus-policy";
import type { WorkspaceAccess } from "@/lib/dashboard-authz";
import { useFocusTrap } from "@/lib/use-focus-trap";
import type { Locale } from "@/lib/i18n";

import type { WorkspaceVaultDocument } from "./types";
type Copy = (typeof dashboardWorkspaceCopy)[Locale];

function vaultFilePreviewable(mime: string): boolean {
  return mime.startsWith("image/") || mime === "application/pdf";
}

export function WorkspaceVaultSection({
  locale,
  copy,
  access,
  vaultDocuments,
}: {
  locale: Locale;
  copy: Copy;
  access: WorkspaceAccess;
  vaultDocuments: WorkspaceVaultDocument[];
}) {
  const [vaultPreviewDoc, setVaultPreviewDoc] = useState<WorkspaceVaultDocument | null>(null);
  const previewWrapRef = useRef<HTMLDivElement>(null);

  const vaultPreviewSrc =
    vaultPreviewDoc && vaultFilePreviewable(vaultPreviewDoc.mimeType)
      ? `/${locale}/dashboard/vault/${vaultPreviewDoc.id}?inline=1`
      : null;

  useFocusTrap(previewWrapRef, {
    active: Boolean(vaultPreviewDoc && vaultPreviewSrc),
    onEscape: () => setVaultPreviewDoc(null),
  });

  return (
    <>
      <Card padding="sm" className="rounded-3xl">
        <SectionHeader
          eyebrow={copy.eyebrow}
          title={copy.vaultTitle}
          subtitle={copy.vaultSubtitle}
          className="max-w-3xl"
        />
        <p className="mt-4 text-xs font-medium text-slate-600">{DOCUMENT_VAULT_POLICY.scanningNote}</p>
        {access.canUploadDocuments ? (
          <form
            encType="multipart/form-data"
            className="mt-6 grid max-w-2xl gap-4 rounded-2xl border border-slate-100 bg-slate-50/80 p-5"
            action={async (fd) => {
              fd.set("locale", locale);
              const r = await registerVaultDocumentAction(fd);
              if ("error" in r && r.error) toast.error(r.error);
              else toast.success("Document uploaded");
            }}
          >
            <input type="hidden" name="locale" value={locale} />
            <FormField label={copy.vaultDocTitle}>
              <TextInput name="title" required placeholder="e.g. AGM minutes April 2026" />
            </FormField>
            <FormField label={copy.vaultDocCategory}>
              <TextInput name="category" required placeholder="minutes, legal, finance…" />
            </FormField>
            <FormField label={copy.vaultChooseFile}>
              <input
                name="file"
                type="file"
                required
                className="block w-full text-sm font-medium text-slate-700 file:mr-4 file:rounded-xl file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-sm file:font-bold file:text-white"
              />
            </FormField>
            <Button type="submit" className="w-fit rounded-2xl">
              {copy.vaultUploadBtn}
            </Button>
          </form>
        ) : null}
        {vaultDocuments.length === 0 ? (
          <div className="mt-8">
            <EmptyState title={copy.vaultTitle} description={copy.vaultEmpty} />
          </div>
        ) : (
          <ul className="mt-8 grid gap-3">
            {vaultDocuments.map((doc) => (
              <li key={doc.id}>
                <Card
                  padding="sm"
                  className="flex flex-col gap-3 border-slate-100 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-sm font-black text-slate-950">{doc.title}</p>
                    <p className="text-xs font-semibold text-slate-500">
                      {doc.category} · {doc.fileName} · {(doc.sizeBytes / 1024).toFixed(1)} KB ·{" "}
                      {doc.scanStatus}
                    </p>
                    <p className="text-xs text-slate-400">{doc.createdAtIso}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {vaultFilePreviewable(doc.mimeType) ? (
                      <Button
                        type="button"
                        variant="secondary"
                        className="rounded-xl text-xs"
                        onClick={() => setVaultPreviewDoc(doc)}
                      >
                        {copy.vaultPreview}
                      </Button>
                    ) : null}
                    <LinkButton
                      href={`/${locale}/dashboard/vault/${doc.id}`}
                      variant="accent"
                      className="rounded-xl text-xs"
                    >
                      {copy.vaultDownload}
                    </LinkButton>
                    {access.canDeleteDocuments ? (
                      <form
                        action={async (fd) => {
                          fd.set("locale", locale);
                          fd.set("documentId", doc.id);
                          const r = await deleteVaultDocumentAction(fd);
                          if ("error" in r && r.error) toast.error(r.error);
                          else toast.success(copy.deleteRow);
                        }}
                      >
                        <Button type="submit" variant="ghost" className="rounded-xl text-xs text-red-700">
                          {copy.vaultDelete}
                        </Button>
                      </form>
                    ) : null}
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </Card>

      {vaultPreviewDoc && vaultPreviewSrc ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setVaultPreviewDoc(null);
          }}
        >
          <div
            ref={previewWrapRef}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col gap-3 rounded-3xl bg-white p-4 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="vault-preview-title"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <p id="vault-preview-title" className="text-sm font-black text-slate-950">
                  {vaultPreviewDoc.title}
                </p>
                <p className="text-xs text-slate-500">
                  {vaultPreviewDoc.fileName} · {vaultPreviewDoc.mimeType}
                </p>
              </div>
              <Button
                type="button"
                variant="secondary"
                className="rounded-xl"
                onClick={() => setVaultPreviewDoc(null)}
              >
                {copy.vaultPreviewClose}
              </Button>
            </div>
            <div className="min-h-0 flex-1 overflow-auto rounded-2xl border border-slate-100 bg-slate-50">
              {vaultPreviewDoc.mimeType.startsWith("image/") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={vaultPreviewSrc}
                  alt=""
                  className="mx-auto max-h-[75vh] w-auto max-w-full object-contain"
                />
              ) : (
                <iframe
                  title={vaultPreviewDoc.title}
                  src={vaultPreviewSrc}
                  className="h-[75vh] w-full rounded-2xl bg-white"
                />
              )}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
