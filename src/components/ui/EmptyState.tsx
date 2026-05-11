/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module components/ui/EmptyState
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { FolderOpen } from "lucide-react";

type EmptyStateProps = {
  title: string;
  description: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center rounded-[2rem] border border-dashed border-slate-200 bg-slate-50/50 p-8 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-slate-100">
        <FolderOpen className="h-8 w-8 text-slate-400" />
      </div>
      <h3 className="mb-1 text-lg font-bold text-slate-900">{title}</h3>
      <p className="max-w-sm text-sm font-medium text-slate-500">
        {description}
      </p>
    </div>
  );
}
