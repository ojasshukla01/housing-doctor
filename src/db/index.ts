/**
 * @fileoverview Drizzle database client (LibSQL); connects using env-resolved URL.
 * @module db/index
 * Housing Doctor — proprietary application source
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import "@/lib/prefer-ipv4-first";

import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";
import { resolveLibsqlUrl } from "@/lib/sqlite-env";

const { url, authToken } = resolveLibsqlUrl();

const client = createClient({ url, authToken });
export const db = drizzle(client, { schema });
