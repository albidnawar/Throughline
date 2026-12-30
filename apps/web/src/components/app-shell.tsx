import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { NavLinks } from "@/components/nav-links";

type AppShellProps = {
  basePath: "/demo" | "/app";
  workspaceName: string;
  /** Shown above the page content, e.g. the demo-mode notice. */
  banner?: ReactNode;
  /** Bottom of the sidebar, e.g. the signed-in user and sign-out button. */
  footer?: ReactNode;
  children: ReactNode;
};

export function AppShell({ basePath, workspaceName, banner, footer, children }: AppShellProps) {
  return (
    <div className="flex min-h-svh flex-col md:flex-row">
      <aside className="flex flex-col gap-4 border-b bg-sidebar p-3 md:sticky md:top-0 md:h-svh md:w-64 md:shrink-0 md:border-r md:border-b-0 md:p-4">
        <div className="flex items-center justify-between gap-2 md:block">
          <Logo href="/" />
          <p className="truncate text-sm text-muted-foreground md:mt-4">
            <span className="sr-only">Workspace: </span>
            {workspaceName}
          </p>
        </div>
        <NavLinks basePath={basePath} />
        <div className="flex items-center justify-between gap-3 text-sm md:mt-auto md:block md:space-y-3">
          {footer}
          <Link href="/#roadmap" className="block text-xs text-muted-foreground hover:text-foreground">
            Roadmap and build status
          </Link>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        {banner}
        <main id="main" className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 md:px-8 md:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
