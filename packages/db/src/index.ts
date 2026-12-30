import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

export * from "./schema";

/** Server-side database client. `prepare: false` is required by Supabase's transaction pooler. */
export function createDb(url: string) {
  const client = postgres(url, { prepare: false });
  return { db: drizzle(client, { schema }), close: () => client.end() };
}
