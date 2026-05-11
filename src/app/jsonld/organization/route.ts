/**
 * @fileoverview Housing Doctor application source (see docs/CODE_CONVENTIONS.md).
 * @module app/jsonld/organization/route
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { buildOrganizationSchema } from "@/lib/json-ld";

export async function GET() {
  return Response.json(buildOrganizationSchema(), {
    headers: {
      "Content-Type": "application/ld+json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
