import { LinkButton } from "@/components/link-button";

export default function NotFound() {
  return (
    <main id="main" className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <p className="text-sm font-medium text-brand">404</p>
      <h1 className="text-2xl font-semibold tracking-tight">This page doesn&apos;t exist</h1>
      <LinkButton href="/" variant="outline">
        Back to the start
      </LinkButton>
    </main>
  );
}
