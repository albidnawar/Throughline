import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/logo";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  const configured = getSupabaseConfig() !== null;
  return (
    <main id="main" className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm space-y-6">
        <Logo />
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Sign in</h1>
          <p className="text-sm text-muted-foreground">No password. We&apos;ll email you a link.</p>
        </div>
        {configured ? (
          <Suspense>
            <LoginForm />
          </Suspense>
        ) : (
          <p role="status" className="rounded-lg border bg-muted/50 p-3 text-sm">
            Sign-in isn&apos;t set up on this deployment yet. Add the Supabase keys from <code>.env.example</code> to turn it
            on.
          </p>
        )}
        <p className="text-sm text-muted-foreground">
          Just looking?{" "}
          <Link href="/demo" className="font-medium text-brand underline-offset-4 hover:underline">
            Explore the demo
          </Link>{" "}
          without an account.
        </p>
      </div>
    </main>
  );
}
