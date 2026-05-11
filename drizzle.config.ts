import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "drizzle-kit";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local", override: true });

function dbUrlForKit(): string {
  const t = process.env.SQLITE_URL?.trim();
  if (t) return t;
  const rel = process.env.SQLITE_PATH || "./data/app.db";
  const abs = path.resolve(process.cwd(), rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  return `file:${abs.replace(/\\/g, "/")}`;
}

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./sqlite/migrations",
  dialect: "sqlite",
  dbCredentials: {
    url: dbUrlForKit(),
  },
});
