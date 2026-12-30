/**
 * The evidence loop: the assumption is the core object; each phase adds one link to it.
 * Mirrors the diagram in the build plan.
 */
const nodes = [
  { label: "Interviews", phase: 2, x: 0 },
  { label: "Insights", phase: 2, x: 196 },
  { label: "Assumptions", phase: 1, x: 392, core: true },
  { label: "Experiments", phase: 4, x: 588 },
  { label: "Reviews", phase: 1, x: 784 },
];
const W = 160;
const H = 64;
const Y = 70;

export function EvidenceLoop() {
  return (
    <figure className="space-y-3">
      <svg
        viewBox="-2 0 950 260"
        role="img"
        aria-labelledby="loop-title loop-desc"
        className="hidden w-full text-foreground sm:block"
      >
        <title id="loop-title">The evidence loop</title>
        <desc id="loop-desc">
          Interviews produce insights, which are evidence for assumptions. Experiments test assumptions and reviews record
          whether they held, which updates the assumption&apos;s status and confidence. PRD specs must cite an assumption for
          every claim.
        </desc>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 10 5 0 10z" className="fill-muted-foreground" />
          </marker>
        </defs>

        {/* left-to-right links */}
        {nodes.slice(0, -1).map((n) => (
          <line key={n.label} x1={n.x + W} y1={Y + H / 2} x2={n.x + 196 - 4} y2={Y + H / 2} className="stroke-muted-foreground" strokeWidth="1.5" markerEnd="url(#arrow)" />
        ))}
        {/* review loops back to the assumption */}
        <path d={`M ${784 + W / 2} ${Y} V 24 H ${392 + W / 2} V ${Y - 4}`} fill="none" className="stroke-brand" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <text x={(392 + 784 + W) / 2} y="16" textAnchor="middle" className="fill-muted-foreground text-[13px]">
          held or broke: status and confidence update
        </text>
        {/* specs cite assumptions */}
        <line x1={392 + W / 2} y1={190} x2={392 + W / 2} y2={Y + H + 4} className="stroke-muted-foreground" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <text x={392 + W / 2 + 12} y={168} className="fill-muted-foreground text-[13px]">
          claims must cite an assumption
        </text>

        {[...nodes, { label: "PRD specs", phase: 3, x: 392, y: 190 }].map((n) => {
          const y = "y" in n ? n.y : Y;
          const core = "core" in n && n.core;
          return (
            <g key={n.label}>
              <rect
                x={n.x}
                y={y}
                width={W}
                height={H}
                rx="10"
                className={core ? "fill-brand/10 stroke-brand" : "fill-card stroke-border"}
                strokeWidth={core ? 2 : 1.5}
              />
              <text x={n.x + W / 2} y={y + 28} textAnchor="middle" className="fill-foreground text-[16px] font-semibold">
                {n.label}
              </text>
              <text x={n.x + W / 2} y={y + 48} textAnchor="middle" className="fill-muted-foreground text-[13px]">
                Phase {n.phase}
              </text>
            </g>
          );
        })}
      </svg>

      <ol className="space-y-1 text-sm sm:hidden">
        <li>1. Interviews become insights (Phase 2)</li>
        <li>2. Insights are evidence for assumptions (Phase 1)</li>
        <li>3. PRD claims must cite an assumption (Phase 3)</li>
        <li>4. Experiments test the assumption (Phase 4)</li>
        <li>5. Reviews record whether it held, and update it (Phase 1)</li>
      </ol>
    </figure>
  );
}
