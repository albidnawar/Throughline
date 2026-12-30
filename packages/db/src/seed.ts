/**
 * Seeds the demo workspace. Safe to run repeatedly: it upserts by slug.
 *
 *   pnpm db:seed   (reads DATABASE_URL from apps/web/.env.local)
 *
 * Demo mode in the web app reads the same data straight from ./demo, so the
 * demo works even before a database exists.
 */
import { config } from "dotenv";
import { createDb, workspaces } from "./index";
import { demoCompany } from "./demo";

config({ path: "../../apps/web/.env.local" });

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error("DATABASE_URL is not set. Add it to apps/web/.env.local (see apps/web/.env.example).");
    process.exit(1);
  }

  const { db, close } = createDb(url);
  try {
    const row = {
      slug: demoCompany.slug,
      name: demoCompany.name,
      tagline: demoCompany.tagline,
      description: demoCompany.description,
      isDemo: true,
    };
    await db.insert(workspaces).values(row).onConflictDoUpdate({ target: workspaces.slug, set: row });
    console.log(`Seeded demo workspace "${demoCompany.name}".`);
  } finally {
    await close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
