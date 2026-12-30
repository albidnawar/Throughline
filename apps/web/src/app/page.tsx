import { ArrowRight } from "lucide-react";
import { EvidenceLoop } from "@/components/evidence-loop";
import { Logo } from "@/components/logo";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/link-button";
import { modules } from "@/lib/modules";
import { phaseStatus, roadmap } from "@/lib/roadmap";


const statusStyle = {
  shipped: "border-transparent bg-emerald-100 text-emerald-900",
  "in progress": "border-transparent bg-brand text-brand-foreground",
  planned: "",
} as const;

export default function Home() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="border-b">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Logo />
          <nav aria-label="Main" className="flex items-center gap-2">
            <LinkButton href="/demo" variant="ghost">
              Demo
            </LinkButton>
            <LinkButton href="/login" variant="outline">
              Sign in
            </LinkButton>
          </nav>
        </div>
      </header>

      <main id="main" className="flex-1">
        <section className="mx-auto max-w-5xl px-4 pt-16 pb-12 md:pt-24">
          <p className="text-sm font-medium text-brand">For PMs who run their own discovery</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-5xl">
            Link every product decision to the evidence behind it and the outcome after it.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Product teams decide things based on assumptions that are rarely written down, rarely linked to evidence and
            almost never checked later. Throughline gives every assumption a source, a check-by date and a recorded outcome.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="/demo" size="lg" className="px-4">
              Explore the demo
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </LinkButton>
            <LinkButton href="/login" size="lg" variant="outline" className="px-4">
              Sign in with email
            </LinkButton>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">The demo needs no account. It uses a fictional meal-kit company.</p>
        </section>

        <section aria-labelledby="loop-heading" className="border-y bg-muted/40">
          <div className="mx-auto max-w-5xl px-4 py-14">
            <h2 id="loop-heading" className="text-2xl font-semibold tracking-tight">
              Every assumption traces back to evidence and forward to an outcome
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              The assumption is the core object. Insights supply its evidence, specs cite it, experiments test it and reviews
              record whether it held. That loop is what makes Throughline more than four separate tools.
            </p>
            <div className="mt-8">
              <EvidenceLoop />
            </div>
          </div>
        </section>

        <section aria-labelledby="modules-heading" className="mx-auto max-w-5xl px-4 py-14">
          <h2 id="modules-heading" className="text-2xl font-semibold tracking-tight">
            Four tools, one shared object
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {modules.map((m) => (
              <div key={m.slug} className="rounded-xl border p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold">{m.name}</h3>
                  <Badge variant="outline">Phase {m.phase}</Badge>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{m.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="roadmap" aria-labelledby="roadmap-heading" className="border-t bg-muted/40">
          <div className="mx-auto max-w-5xl px-4 py-14">
            <h2 id="roadmap-heading" className="text-2xl font-semibold tracking-tight">
              Built in public, one phase at a time
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Six phases over about 14 weeks. Each phase ships a release and has to pass a gate before the next one starts.
            </p>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {roadmap.map((p) => {
                const status = phaseStatus(p.phase);
                return (
                  <li key={p.phase} className="rounded-xl border bg-card p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm text-muted-foreground">
                        Phase {p.phase} · {p.weeks}
                      </p>
                      <Badge variant="outline" className={statusStyle[status]}>
                        {status}
                      </Badge>
                    </div>
                    <p className="mt-1 font-semibold">{p.name}</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">Gate:</span> {p.gate}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-6 text-sm text-muted-foreground">
          <p>Throughline · MIT licensed</p>
          <p>A portfolio project covering the full PM loop: discovery, specs, experiments and learning from outcomes.</p>
        </div>
      </footer>
    </div>
  );
}
