/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/jsonld/website/route
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { buildWebSiteSchema } from "@/lib/json-ld";

export async function GET() {
  return Response.json(buildWebSiteSchema(), {
    headers: {
      "Content-Type": "application/ld+json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
