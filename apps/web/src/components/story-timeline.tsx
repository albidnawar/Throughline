import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { modules } from "@/lib/modules";
import type { StoryStep } from "@throughline/db/demo";

const kindLabel: Record<StoryStep["kind"], string> = {
  source: "Interviews",
  insight: "Insight",
  assumption: "Assumption",
  decision: "Decision",
  spec: "Spec",
  experiment: "Experiment",
  review: "Review",
};

const dateFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export function StoryTimeline({ steps, basePath }: { steps: StoryStep[]; basePath: string }) {
  return (
    <ol className="relative space-y-6 border-l pl-6">
      {steps.map((step) => {
        const mod = modules.find((m) => m.phase === step.phase);
        return (
          <li key={step.title} className="relative">
            <span className="absolute top-1.5 -left-[29px] size-2.5 rounded-full bg-brand ring-4 ring-background" aria-hidden="true" />
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="font-medium text-foreground">{kindLabel[step.kind]}</span>
              <time dateTime={step.date}>{dateFormat.format(new Date(step.date))}</time>
              {mod && (
                <Link href={`${basePath}/${mod.slug}`}>
                  <Badge variant="outline">
                    {mod.name} · Phase {mod.phase}
                  </Badge>
                </Link>
              )}
            </div>
            <p className="mt-1 font-medium">{step.title}</p>
            <p className="text-sm text-muted-foreground">{step.detail}</p>
          </li>
        );
      })}
    </ol>
  );
}
