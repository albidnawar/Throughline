import Link from "next/link";
import { cn } from "@/lib/utils";

/** A thread passing through three points: evidence, decision, outcome. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-6", className)}>
      <rect width="32" height="32" rx="8" className="fill-brand" />
      <path
        d="M5 20c4 0 5-8 9-8s4 8 8 8 4-6 5-6"
        fill="none"
        stroke="white"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
      <circle cx="9.5" cy="16" r="2" fill="white" />
      <circle cx="18" cy="16" r="2" fill="white" />
      <circle cx="25" cy="16.5" r="2" fill="white" />
    </svg>
  );
}

export function Logo({ href = "/", className }: { href?: string; className?: string }) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-2 font-semibold tracking-tight", className)}>
      <LogoMark />
      <span>Throughline</span>
    </Link>
  );
}
