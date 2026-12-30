import { sql } from "drizzle-orm";
import { boolean, pgPolicy, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { anonRole, authenticatedRole, authUid, authUsers } from "drizzle-orm/supabase";

/**
 * Phase 0 schema: just the workspace that every later object hangs off.
 *
 * v1 is single user (see docs/DECISIONS.md), so a workspace has one owner.
 * The seeded demo workspace has no owner and is readable by anyone, which is
 * what lets visitors explore without signing up.
 *
 * Later phases add: decisions, assumptions, reviews (1); sources, quotes,
 * insights (2); specs, lint findings (3); experiments (4).
 */
export const workspaces = pgTable(
  "workspaces",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: text("slug").notNull().unique(),
    name: text("name").notNull(),
    tagline: text("tagline").notNull().default(""),
    description: text("description").notNull().default(""),
    isDemo: boolean("is_demo").notNull().default(false),
    ownerId: uuid("owner_id").references(() => authUsers.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    pgPolicy("demo workspaces are public", {
      for: "select",
      to: [anonRole, authenticatedRole],
      using: sql`${t.isDemo} = true`,
    }),
    pgPolicy("owners manage their workspaces", {
      for: "all",
      to: authenticatedRole,
      using: sql`${t.ownerId} = ${authUid}`,
      withCheck: sql`${t.ownerId} = ${authUid} and ${t.isDemo} = false`,
    }),
  ],
).enableRLS();

export type Workspace = typeof workspaces.$inferSelect;
export type NewWorkspace = typeof workspaces.$inferInsert;
