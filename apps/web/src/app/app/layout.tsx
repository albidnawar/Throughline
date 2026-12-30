import { Suspense } from "react";
import { AppShell } from "@/components/app-shell";
import { UserMenu } from "@/components/user-menu";

// The proxy only lets signed-in users reach /app.
export default function SignedInLayout({ children }: LayoutProps<"/app">) {
  return (
    <AppShell
      basePath="/app"
      workspaceName="Your workspace"
      footer={
        <Suspense fallback={<span className="text-muted-foreground">Loading account…</span>}>
          <UserMenu />
        </Suspense>
      }
    >
      {children}
    </AppShell>
  );
}
