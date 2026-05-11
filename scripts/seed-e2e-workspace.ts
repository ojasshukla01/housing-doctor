/**
 * Idempotent-ish seed for end-to-end manual QA: extra roles, a payment row, vault file + metadata,
 * and a second society for platform_admin switching.
 *
 * Run after migrations: `npm run db:migrate` then `npm run db:seed:e2e`
 *
 * --- UAT accounts (passwordless email sign-in; use locale /en, /mr, or /hi) ---
 * Main society "Shree Ganesh CHS" (11111111-1111-1111-1111-111111111111):
 *   secretary@example.com          → secretary (full MC)
 *   committee@example.com           → committee (full MC)
 *   member@example.com              → member (own invoices, vault read, complaints register)
 *   tenant@example.com             → tenant (renter self-service; seeded on empty DB only)
 *   platform@example.com           → platform_admin — developer/support style login (see note below)
 *   auditor@e2e.test              → auditor (after seed)
 *   treasurer.ro@e2e.test         → treasurer_readonly (after seed)
 * Developer note: there is intentionally NO all-powerful "god" login in the app. Use
 * `platform@example.com` (role platform_admin) to switch societies and read tenant data for support.
 * For MC-only actions in dev, use secretary@example.com or add a throwaway MC login. Raw DB tools stay
 * the escape hatch for schema inspection.
 *
 * Second society "Seva Park CHS (E2E second)":
 *   second.society@e2e.test       → secretary (sign in; platform@ switches context to this society)
 */
import path from "node:path";
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createClient } from "@libsql/client";
import dotenv from "dotenv";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/libsql";
import { migrate } from "drizzle-orm/libsql/migrator";

import * as schema from "../src/db/schema";
import { resolveLibsqlUrl } from "../src/lib/sqlite-env";
import { societyVaultDir } from "../src/lib/vault-paths";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({ path: path.resolve(__dirname, "../.env.local"), override: true });

const MAIN_SOCIETY = "11111111-1111-1111-1111-111111111111";
const SAMPLE_INVOICE = "66666666-6666-6666-6666-666666666666";
const SECRETARY_MEMBER = "22222222-2222-2222-2222-222222222222";
const SECOND_SOCIETY = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa";
const VAULT_DOC_ID = "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee";

async function main() {
  const { url, authToken } = resolveLibsqlUrl();
  const client = createClient({ url, authToken });
  const dbMigrate = drizzle(client);
  const migrationsFolder = path.resolve(__dirname, "../sqlite/migrations");
  await migrate(dbMigrate, { migrationsFolder });

  const db = drizzle(client, { schema });

  try {
    await db
      .insert(schema.societies)
      .values({
        id: SECOND_SOCIETY,
        name: "Seva Park CHS (E2E second)",
        slug: "seva-park-chs-e2e",
        city: "Pune",
        registrationNumber: "E2E-SECOND",
        focusTopicSlug: null,
      })
      .onConflictDoNothing();

    const e2eMembers: Array<typeof schema.members.$inferInsert> = [
      {
        id: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
        societyId: MAIN_SOCIETY,
        email: "auditor@e2e.test",
        fullName: "External Auditor (E2E)",
        phone: "+91 91000 00001",
        flatLabel: "Audit",
        role: "auditor",
      },
      {
        id: "cccccccc-cccc-cccc-cccc-cccccccccccc",
        societyId: MAIN_SOCIETY,
        email: "treasurer.ro@e2e.test",
        fullName: "Read-only Treasurer (E2E)",
        phone: "+91 91000 00002",
        flatLabel: "Finance-RO",
        role: "treasurer_readonly",
      },
      {
        id: "dddddddd-dddd-dddd-dddd-dddddddddddd",
        societyId: SECOND_SOCIETY,
        email: "second.society@e2e.test",
        fullName: "Second Society Contact",
        phone: "+91 91000 00003",
        flatLabel: "A-1",
        role: "secretary",
      },
    ];

    for (const m of e2eMembers) {
      const [existing] = await db
        .select({ id: schema.members.id })
        .from(schema.members)
        .where(eq(schema.members.email, m.email))
        .limit(1);
      if (existing) {
        await db
          .update(schema.members)
          .set({
            societyId: m.societyId,
            fullName: m.fullName,
            phone: m.phone,
            flatLabel: m.flatLabel,
            role: m.role,
          })
          .where(eq(schema.members.email, m.email));
      } else {
        await db.insert(schema.members).values(m);
      }
    }

    await db.insert(schema.societySettings).values({ societyId: SECOND_SOCIETY }).onConflictDoNothing();

    const paymentId = "eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee";
    await db
      .insert(schema.invoicePayments)
      .values({
        id: paymentId,
        societyId: MAIN_SOCIETY,
        invoiceId: SAMPLE_INVOICE,
        amountPaise: 150_000,
        method: "upi",
        reference: "E2E-UPI-REF",
        paidAt: new Date(),
        recordedByMemberId: SECRETARY_MEMBER,
        notes: "Seed partial payment for reconciliation UI",
      })
      .onConflictDoNothing();

    const [inv] = await db
      .select()
      .from(schema.invoices)
      .where(eq(schema.invoices.id, SAMPLE_INVOICE))
      .limit(1);
    if (inv) {
      const pays = await db
        .select({ amount: schema.invoicePayments.amountPaise })
        .from(schema.invoicePayments)
        .where(eq(schema.invoicePayments.invoiceId, SAMPLE_INVOICE));
      const total = pays.reduce((s, p) => s + p.amount, 0);
      const status = total >= inv.amountPaise ? "paid" : total > 0 ? "partial" : inv.status;
      await db.update(schema.invoices).set({ status }).where(eq(schema.invoices.id, SAMPLE_INVOICE));
    }

    const vaultDir = societyVaultDir(MAIN_SOCIETY);
    const storedName = `${VAULT_DOC_ID}_agm-minutes-seed.pdf`;
    const abs = path.join(vaultDir, storedName);
    await writeFile(abs, "%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF\n", "utf8");

    await db
      .insert(schema.societyDocuments)
      .values({
        id: VAULT_DOC_ID,
        societyId: MAIN_SOCIETY,
        title: "AGM minutes (E2E seed)",
        category: "minutes",
        fileName: "agm-minutes-seed.pdf",
        mimeType: "application/pdf",
        sizeBytes: 64,
        storagePath: `${MAIN_SOCIETY}/${storedName}`.replace(/\\/g, "/"),
        scanStatus: "skipped",
        uploadedByMemberId: SECRETARY_MEMBER,
      })
      .onConflictDoNothing();

    console.log(
      "E2E seed complete. Sign in as auditor@e2e.test, treasurer.ro@e2e.test, or platform@example.com (switch to second society).",
    );
  } catch (e) {
    console.error(e);
    process.exitCode = 1;
  } finally {
    client.close();
  }
}

void main();
