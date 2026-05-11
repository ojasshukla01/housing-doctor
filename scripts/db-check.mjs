import fs from "node:fs";
import path from "node:path";
import { createClient } from "@libsql/client";
import dotenv from "dotenv";

function formatErr(err) {
  if (err instanceof Error) {
    const extra = err.cause ? ` cause=${formatErr(err.cause)}` : "";
    return `${err.name}: ${err.message}${err.code ? ` [${err.code}]` : ""}${extra}`;
  }
  return String(err);
}

function resolveUrl() {
  dotenv.config({ path: ".env.local", override: true });
  const trimmed = process.env.SQLITE_URL?.trim();
  if (trimmed) return { url: trimmed, authToken: process.env.SQLITE_AUTH_TOKEN };
  const rel = process.env.SQLITE_PATH?.trim() || "./data/app.db";
  const abs = path.resolve(process.cwd(), rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  return {
    url: `file:${abs.replace(/\\/g, "/")}`,
    authToken: process.env.SQLITE_AUTH_TOKEN,
  };
}

async function main() {
  const { url, authToken } = resolveUrl();
  console.log("LibSQL URL:", url.replace(/:[^:@/]+@/, ":****@"));
  const client = createClient({ url, authToken });

  try {
    await client.execute(
      "SELECT 1 as ok",
    );
    console.log("OK  database reachable");

    const tables = await client.execute({
      sql: `select name from sqlite_master
        where type = 'table' and name in ('societies','members','invoices','dashboard_records','leads')
        order by name`,
    });

    const names = tables.rows.map((r) => r.name ?? r[0]).filter(Boolean);
    console.log("Tables found:", names.join(", ") || "(none)");

    let mig = null;
    try {
      mig = await client.execute(
        `select id, hash, created_at from "__drizzle_migrations" order by created_at`,
      );
    } catch {
      mig = null;
    }
    if (mig && mig.rows.length) {
      console.log("Drizzle migrations applied:", mig.rows.length, "rows");
    } else {
      console.log(
        "drizzle.__drizzle_migrations: (missing — run npm run db:migrate)",
      );
    }
  } catch (e) {
    console.error("DB check failed:", formatErr(e));
    process.exitCode = 1;
  } finally {
    client.close();
  }
}

main().catch((e) => {
  console.error("Fatal:", formatErr(e));
  process.exit(1);
});
