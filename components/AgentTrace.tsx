"use client";

import { useState } from "react";
import { traces, type TraceTag } from "@/lib/content";

const tagColor: Record<TraceTag, string> = {
  buyer: "text-signal",
  redis: "text-muted-foreground",
  agent: "text-foreground",
  tool: "text-muted-foreground",
  guard: "text-muted-foreground",
  reply: "text-primary",
};

/** A terminal that replays three kinds of agent turn. Remounting on tab change restarts the animation. */
export default function AgentTrace() {
  const [selected, setSelected] = useState(0);
  const trace = traces[selected];
  const longest = Math.max(...traces.map((t) => t.lines.length));

  return (
    <figure className="w-full">
      <div className="border-glow overflow-hidden rounded-lg bg-card text-left shadow-glow">
        <div className="flex items-center justify-between gap-3 border-b px-4">
          <span className="truncate text-xs text-muted-foreground">agent trace</span>
          <div role="group" aria-label="Choose an example turn" className="flex">
            {traces.map((t, i) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={i === selected}
                onClick={() => setSelected(i)}
                className={`-mb-px h-11 border-b-2 px-3 text-xs font-medium transition-colors ${
                  i === selected
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div className="p-4 text-[13px] leading-6" style={{ minHeight: `calc(${longest + 1} * 1.75rem + 2rem)` }}>
          <ol key={trace.id} aria-live="polite">
            {trace.lines.map((line, i) => (
              <li
                key={i}
                className="trace-line grid grid-cols-[3.75rem_1fr] pb-1"
                style={{ animationDelay: `${0.25 + i * 0.38}s` }}
              >
                <span className={`${tagColor[line.tag]} font-semibold`}>{line.tag}</span>
                <span className={line.tag === "buyer" || line.tag === "reply" ? "text-foreground" : "text-muted-foreground"}>
                  {line.text}
                </span>
              </li>
            ))}
          </ol>
          <span className="caret" aria-hidden />
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-muted-foreground">
        Simplified examples of turns I have worked on
      </figcaption>
    </figure>
  );
}
