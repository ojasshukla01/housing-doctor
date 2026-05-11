/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/not-found
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-blue-700">
          Housing Doctor
        </p>
        <h1 className="mt-4 text-5xl font-black tracking-tight text-slate-950">
          Page not found
        </h1>
        <p className="mt-4 max-w-md text-lg leading-7 text-slate-600">
          We couldn&apos;t find what you were looking for. Try visiting the
          guidance library instead.
        </p>
        <Link
          href="/en"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-4 text-sm font-black text-white hover:bg-slate-800"
        >
          Go to Housing Doctor
        </Link>
      </body>
    </html>
  );
}
