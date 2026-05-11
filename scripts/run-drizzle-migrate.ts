import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@libsql/client";
import dotenv from "dotenv";
import { type LibSQLDatabase, drizzle } from "drizzle-orm/libsql";
import { migrate } from "drizzle-orm/libsql/migrator";

import * as schema from "../src/db/schema";
import { resolveLibsqlUrl } from "../src/lib/sqlite-env";
import { eq } from "drizzle-orm";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({ path: path.resolve(__dirname, "../.env.local"), override: true });

async function seedIfEmpty(db: LibSQLDatabase<typeof schema>) {
  const existing = await db.select().from(schema.societies).limit(1);
  if (existing.length > 0) return;

  await db.insert(schema.societies).values({
    id: "11111111-1111-1111-1111-111111111111",
    name: "Shree Ganesh Cooperative Housing Society",
    slug: "shree-ganesh-chs",
    city: "Mumbai",
    registrationNumber: "Example registration / PAN",
    focusTopicSlug: "society-elections",
  });

  await db.insert(schema.members).values([
    {
      id: "22222222-2222-2222-2222-222222222222",
      societyId: "11111111-1111-1111-1111-111111111111",
      email: "secretary@example.com",
      fullName: "Rajesh Kulkarni (Secretary)",
      phone: "+91 90000 00001",
      flatLabel: "Office",
      role: "secretary",
    },
    {
      id: "33333333-3333-3333-3333-333333333333",
      societyId: "11111111-1111-1111-1111-111111111111",
      email: "member@example.com",
      fullName: "Anita Deshmukh",
      phone: "+91 90000 00002",
      flatLabel: "A-402",
      role: "member",
    },
    {
      id: "44444444-4444-4444-4444-444444444444",
      societyId: "11111111-1111-1111-1111-111111111111",
      email: "committee@example.com",
      fullName: "Suresh Patil (Committee)",
      phone: "+91 90000 00003",
      flatLabel: "B-105",
      role: "committee",
    },
    {
      id: "77777777-7777-7777-7777-777777777777",
      societyId: "11111111-1111-1111-1111-111111111111",
      email: "tenant@example.com",
      fullName: "Priya Nair (Tenant)",
      phone: "+91 90000 00004",
      flatLabel: "A-402 (tenant)",
      role: "tenant",
    },
    {
      id: "55555555-5555-5555-5555-555555555555",
      societyId: "11111111-1111-1111-1111-111111111111",
      email: "platform@example.com",
      fullName: "Website Administrator",
      phone: "+91 90000 00999",
      flatLabel: "Platform",
      role: "platform_admin",
    },
  ]);

  await db.insert(schema.dashboardRecords).values({
    moduleSlug: "notices",
    title: "Water tank cleaning — Sunday 6 AM to 2 PM",
    meta: "Posted for all wings · MC approved",
    status: "Published",
    societyId: "11111111-1111-1111-1111-111111111111",
    createdByMemberId: "22222222-2222-2222-2222-222222222222",
  });

  await db.insert(schema.invoices).values([
    {
      id: "66666666-6666-6666-6666-666666666666",
      societyId: "11111111-1111-1111-1111-111111111111",
      memberId: "33333333-3333-3333-3333-333333333333",
      category: "maintenance",
      title: "Monthly maintenance — April 2026",
      amountPaise: 450_000,
      periodLabel: "April 2026",
      dueDate: "2026-05-15",
      status: "sent",
      notes: "Includes sinking fund component as per AGM resolution.",
      createdByMemberId: "22222222-2222-2222-2222-222222222222",
      emailNotificationSentAt: new Date(),
    },
    {
      id: "88888888-8888-8888-8888-888888888881",
      societyId: "11111111-1111-1111-1111-111111111111",
      memberId: "77777777-7777-7777-7777-777777777777",
      category: "maintenance",
      title: "Tenant share — maintenance April 2026",
      amountPaise: 225_000,
      periodLabel: "April 2026",
      dueDate: "2026-05-15",
      status: "sent",
      notes: "Demo invoice on tenant login for the same period.",
      createdByMemberId: "22222222-2222-2222-2222-222222222222",
      emailNotificationSentAt: new Date(),
    },
  ]);

  await db.insert(schema.societySettings).values({
    societyId: "11111111-1111-1111-1111-111111111111",
    fiscalYearStartMonth: 4,
    maintenanceDueDay: 10,
    defaultCurrency: "INR",
    notes: "Starter preferences — edit anytime from Settings.",
  });

  console.log("Seeded starter society, members, record, invoice, and settings.");
}

async function ensureDefaultSocietySettings(db: LibSQLDatabase<typeof schema>) {
  const rows = await db.select({ id: schema.societies.id }).from(schema.societies);
  for (const { id } of rows) {
    const [ex] = await db
      .select({ societyId: schema.societySettings.societyId })
      .from(schema.societySettings)
      .where(eq(schema.societySettings.societyId, id))
      .limit(1);
    if (!ex) {
      await db.insert(schema.societySettings).values({ societyId: id });
    }
  }
}

async function main() {
  const { url, authToken } = resolveLibsqlUrl();
  const client = createClient({ url, authToken });
  const dbMigrate = drizzle(client);
  const db = drizzle(client, { schema });
  const migrationsFolder = path.resolve(__dirname, "../sqlite/migrations");

  try {
    await migrate(dbMigrate, { migrationsFolder });
    console.log("Migrations applied from", migrationsFolder);
    await seedIfEmpty(db);
    await ensureDefaultSocietySettings(db);
  } catch (e) {
    console.error(e);
    process.exitCode = 1;
  } finally {
    client.close();
  }
}

void main();
