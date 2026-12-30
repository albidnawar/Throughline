/**
 * Only allow redirects to paths on this site. Blocks open redirects such as
 * `?next=https://evil.example` or `?next=//evil.example`.
 */
export function safeNext(next: string | null | undefined, fallback = "/app"): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return fallback;
  return next;
}
