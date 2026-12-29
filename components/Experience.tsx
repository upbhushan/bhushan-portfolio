import { Building2, Calendar } from "lucide-react";
import { BadgeList, Card, Section } from "@/components/ui/primitives";
import { experience } from "@/lib/content";

export default function Experience() {
  return (
    <Section id="experience" tinted title="Experience" subtitle="From intern to full-time engineer on the same product.">
      <ol className="relative mx-auto max-w-3xl space-y-8 border-l border-primary/25 pl-6 sm:pl-10">
        {experience.map((job) => (
          <li key={job.position} className="reveal relative">
            <span
              aria-hidden
              className="absolute top-7 -left-6 size-3 -translate-x-1/2 rounded-full border-2 border-primary bg-background sm:-left-10"
            />
            <Card as="article" className="space-y-4 p-5 sm:p-6">
              <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="text-lg transition-colors duration-300 group-hover:text-primary">{job.position}</h3>
                  <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Building2 className="size-3.5 shrink-0" aria-hidden />
                    {job.company}
                  </p>
                </div>
                <p className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground md:mt-1.5">
                  <Calendar className="size-3.5" aria-hidden />
                  {job.duration}
                </p>
              </div>
              <BadgeList items={job.technologies} label="Technologies" />
              <ul className="space-y-2.5">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm">
                    <span aria-hidden className="text-primary">&gt;</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  );
}
