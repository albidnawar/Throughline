import Link from "next/link";
import { Info } from "lucide-react";
import { demoCompany } from "@throughline/db/demo";
import { AppShell } from "@/components/app-shell";

function DemoBanner() {
  return (
    <div role="note" className="flex flex-wrap items-center gap-x-2 gap-y-1 border-b bg-brand/10 px-4 py-2 text-sm md:px-8">
      <Info className="size-4 shrink-0 text-brand" aria-hidden="true" />
      <span>
        <strong className="font-medium">Demo mode.</strong> {demoCompany.name} is a fictional company. Explore freely, no
        account needed.
      </span>
    </div>
  );
}

export default function DemoLayout({ children }: LayoutProps<"/demo">) {
  return (
    <AppShell
      basePath="/demo"
      workspaceName={`${demoCompany.name} (demo)`}
      banner={<DemoBanner />}
      footer={
        <Link href="/login" className="font-medium text-brand hover:underline">
          Start your own workspace
        </Link>
      }
    >
      {children}
    </AppShell>
  );
}
