import type { Metadata } from "next";
import { ListChecks } from "lucide-react";
import { LinkButton } from "@/components/link-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = { title: "Your workspace" };

export default function WorkspaceOverview() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Your workspace</h1>
        <p className="max-w-2xl text-muted-foreground">
          This is where your decisions, assumptions and evidence will live. Modules unlock as each build phase ships.
        </p>
      </header>

      <Card>
        <CardHeader>
          <div className="mb-2 flex size-9 items-center justify-center rounded-lg bg-brand/10 text-brand">
            <ListChecks className="size-5" aria-hidden="true" />
          </div>
          <CardTitle>Nothing here yet</CardTitle>
          <CardDescription>
            The Assumption Ledger arrives in Phase 1. You&apos;ll log a decision, write down the assumptions behind it and set
            a date to check whether each one held.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <LinkButton href="/demo">
            See the demo story
          </LinkButton>
          <LinkButton href="/#roadmap" variant="outline">
            View the roadmap
          </LinkButton>
        </CardContent>
      </Card>
    </div>
  );
}
