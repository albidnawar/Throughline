"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { MailCheck } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { sendMagicLink, type LoginState } from "./actions";

const linkErrors: Record<string, string> = {
  link: "That sign-in link is invalid or has expired. Request a new one.",
  "not-configured": "Sign-in isn't set up on this deployment yet.",
};

export function LoginForm() {
  const searchParams = useSearchParams();
  const [state, action, pending] = useActionState<LoginState, FormData>(sendMagicLink, { status: "idle" });
  const linkError = linkErrors[searchParams.get("error") ?? ""];

  if (state.status === "sent") {
    return (
      <Alert>
        <MailCheck aria-hidden="true" />
        <AlertTitle>Check your email</AlertTitle>
        <AlertDescription>
          We sent a sign-in link to {state.email}. It works once and expires in an hour.
        </AlertDescription>
      </Alert>
    );
  }

  const error = state.status === "error" ? state.message : linkError;
  return (
    <form action={action} className="space-y-4" noValidate>
      <input type="hidden" name="next" value={searchParams.get("next") ?? ""} />
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@company.com"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "login-error" : undefined}
        />
      </div>
      {error && (
        <p id="login-error" role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <Button type="submit" className="w-full" size="lg" disabled={pending}>
        {pending ? "Sending link…" : "Email me a sign-in link"}
      </Button>
    </form>
  );
}
