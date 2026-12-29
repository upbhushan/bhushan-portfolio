"use client";

import { useRef } from "react";
import { ArrowUpRight, Calendar, X } from "lucide-react";
import FlowDiagram from "@/components/FlowDiagram";
import { BadgeList, buttonClass, Card } from "@/components/ui/primitives";
import type { CaseStudy } from "@/lib/content";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-1.5 text-sm text-primary">{title}</h4>
      <div className="text-sm">{children}</div>
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden className="text-primary">&gt;</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectCard({ project }: { project: CaseStudy }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = `${project.id}-title`;

  return (
    <Card as="article" className="reveal flex h-full flex-col overflow-hidden">
      <div className="flex h-40 items-center border-b bg-secondary/50 px-5 sm:px-6">
        <FlowDiagram flow={project.flow} title={project.title} />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div>
          <h3 className="text-lg leading-tight transition-colors duration-300 group-hover:text-primary">{project.title}</h3>
          <p className="mt-1.5 flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="size-3.5 shrink-0" aria-hidden />
            {project.duration}, {project.kind}
          </p>
        </div>
        <p className="text-sm">{project.summary}</p>
        <p className="text-sm font-semibold text-primary">{project.impact}</p>
        <BadgeList items={project.technologies} label="Technologies" />
        <button
          type="button"
          onClick={() => dialog.current?.showModal()}
          aria-haspopup="dialog"
          aria-label={`Read the case study: ${project.title}`}
          className={`${buttonClass("outline")} mt-auto w-full`}
        >
          Read the case study
          <ArrowUpRight className="size-3.5" aria-hidden />
        </button>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
        className="border-glow m-auto max-h-[88dvh] w-[calc(100%-2rem)] max-w-3xl overflow-hidden rounded-lg bg-card text-foreground"
      >
        <div className="flex max-h-[88dvh] flex-col">
          <div className="flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-7">
            <div>
              <h3 id={titleId} className="text-xl">{project.title}</h3>
              <p className="text-xs text-muted-foreground">{project.duration}, {project.kind}</p>
            </div>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Close case study"
              className="-mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-primary"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>

          <div tabIndex={0} role="region" aria-labelledby={titleId} className="space-y-6 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7">
            <div className="rounded-md bg-secondary/50 px-4 py-6">
              <FlowDiagram flow={project.flow} title={project.title} />
            </div>
            <Block title="Problem">{project.problem}</Block>
            <Block title="What I built">{project.built}</Block>
            <Block title="How it works">{project.architecture}</Block>
            <Block title="My contribution"><Bullets items={project.contribution} /></Block>
            <Block title="Engineering challenges"><Bullets items={project.challenges} /></Block>
            <Block title="Outcome">{project.outcome}</Block>
            <BadgeList items={project.technologies} label="Technologies" />
          </div>
        </div>
      </dialog>
    </Card>
  );
}
