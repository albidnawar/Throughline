import type { Metadata } from "next";
import { demoCompany } from "@throughline/db/demo";
import { StoryTimeline } from "@/components/story-timeline";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = { title: `Demo: ${demoCompany.name}` };

export default function DemoOverview() {
  const c = demoCompany;
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm text-muted-foreground">{c.tagline}</p>
        <h1 className="text-3xl font-semibold tracking-tight">{c.name}</h1>
        <p className="max-w-2xl text-muted-foreground">{c.description}</p>
      </header>

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {c.facts.map((f) => (
          <div key={f.label} className="rounded-xl border p-3">
            <dt className="text-xs text-muted-foreground">{f.label}</dt>
            <dd className="mt-1 text-lg font-semibold tabular-nums">{f.value}</dd>
          </div>
        ))}
      </dl>

      <Card className="ring-brand/30">
        <CardHeader>
          <CardDescription>The decision we follow through the loop</CardDescription>
          <CardTitle className="text-lg">{c.centralQuestion}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Owned by {c.pm.name}, {c.pm.role}.
        </CardContent>
      </Card>

      <section aria-labelledby="story-heading" className="space-y-4">
        <div>
          <h2 id="story-heading" className="text-xl font-semibold tracking-tight">
            The story so far
          </h2>
          <p className="text-sm text-muted-foreground">
            One decision, from interviews to review. Each step becomes explorable when its module ships.
          </p>
        </div>
        <StoryTimeline steps={c.story} basePath="/demo" />
      </section>
    </div>
  );
}
