"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FlaskConical, LayoutDashboard, ListChecks, Lock, MessageSquareQuote, ScrollText } from "lucide-react";
import { cn } from "@/lib/utils";
import { isUnlocked, modules, type ModuleSlug } from "@/lib/modules";

const icons: Record<ModuleSlug, typeof ListChecks> = {
  ledger: ListChecks,
  insights: MessageSquareQuote,
  linter: ScrollText,
  experiments: FlaskConical,
};

export function NavLinks({ basePath }: { basePath: string }) {
  const pathname = usePathname();
  const linkClass = (active: boolean) =>
    cn(
      "flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-sm whitespace-nowrap transition-colors",
      active ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground" : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground",
    );

  return (
    <nav aria-label="Workspace" className="flex flex-wrap gap-1 md:flex-col md:flex-nowrap">
      <Link href={basePath} className={linkClass(pathname === basePath)} aria-current={pathname === basePath ? "page" : undefined}>
        <LayoutDashboard className="size-4" aria-hidden="true" />
        Overview
      </Link>
      <p className="mt-4 mb-1 hidden px-2.5 text-xs font-medium tracking-wide text-muted-foreground uppercase md:block">
        Modules
      </p>
      {modules.map((m) => {
        const href = `${basePath}/${m.slug}`;
        const active = pathname === href;
        const Icon = icons[m.slug];
        const locked = !isUnlocked(m);
        return (
          <Link key={m.slug} href={href} className={linkClass(active)} aria-current={active ? "page" : undefined}>
            <Icon className="size-4" aria-hidden="true" />
            <span className="flex-1">{m.name}</span>
            {locked && (
              <span className="ml-2 inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Lock className="size-3" aria-hidden="true" />
                <span className="sr-only">Locked until</span>P{m.phase}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
