import type { CaseStudy } from "@/lib/content";

const node = "rounded border border-primary/30 bg-card px-2 py-1 text-center text-[11px] leading-tight font-medium";

/** Architecture strip: steps joined by arrows, with parallel steps stacked. */
export default function FlowDiagram({ flow, title }: { flow: CaseStudy["flow"]; title: string }) {
  const description = flow.map((step) => (Array.isArray(step) ? step.join(" and ") : step)).join(", then ");
  return (
    <div role="img" aria-label={`${title} flow: ${description}`} className="flex flex-wrap items-center gap-y-2.5">
      {flow.map((step, i) => (
        <div key={i} className="flex items-center">
          {Array.isArray(step) ? (
            <div className="flex flex-col gap-1">
              {step.map((name) => (
                <span key={name} className={node}>{name}</span>
              ))}
            </div>
          ) : (
            <span className={node}>{step}</span>
          )}
          {i < flow.length - 1 && <span className="px-1.5 text-xs text-primary">→</span>}
        </div>
      ))}
    </div>
  );
}
