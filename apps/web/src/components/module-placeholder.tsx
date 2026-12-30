import Link from "next/link";
import { CheckCircle2, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { ModuleInfo } from "@/lib/modules";
import type { StoryStep } from "@throughline/db/demo";

type Props = {
  module: ModuleInfo;
  /** Demo story steps this module will make explorable. */
  storySteps?: StoryStep[];
};

export function ModulePlaceholder({ module, storySteps = [] }: Props) {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <Badge variant="outline" className="gap-1">
          <Lock aria-hidden="true" />
          Coming in Phase {module.phase}
        </Badge>
        <h1 className="text-2xl font-semibold tracking-tight">{module.name}</h1>
        <p className="max-w-2xl text-muted-foreground">{module.summary}</p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>What this module will do</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {module.highlights.map((h) => (
              <li key={h} className="flex gap-2">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {storySteps.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>In the demo story</CardTitle>
            <CardDescription>When this module ships, you&apos;ll be able to open these steps.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {storySteps.map((s) => (
                <li key={s.title}>
                  <p className="font-medium">{s.title}</p>
                  <p className="text-sm text-muted-foreground">{s.detail}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      <p className="text-sm text-muted-foreground">
        Throughline ships one phase at a time.{" "}
        <Link href="/#roadmap" className="underline underline-offset-4 hover:text-foreground">
          See the roadmap
        </Link>
        .
      </p>
    </div>
  );
}
