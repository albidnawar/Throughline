CREATE TABLE "workspaces" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"tagline" text DEFAULT '' NOT NULL,
	"description" text DEFAULT '' NOT NULL,
	"is_demo" boolean DEFAULT false NOT NULL,
	"owner_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "workspaces_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
ALTER TABLE "workspaces" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "workspaces" ADD CONSTRAINT "workspaces_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "auth"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE POLICY "demo workspaces are public" ON "workspaces" AS PERMISSIVE FOR SELECT TO "anon", "authenticated" USING ("workspaces"."is_demo" = true);--> statement-breakpoint
CREATE POLICY "owners manage their workspaces" ON "workspaces" AS PERMISSIVE FOR ALL TO "authenticated" USING ("workspaces"."owner_id" = (select auth.uid())) WITH CHECK ("workspaces"."owner_id" = (select auth.uid()) and "workspaces"."is_demo" = false);