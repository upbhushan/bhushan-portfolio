import { ArrowUpRight, GraduationCap } from "lucide-react";
import { Card, ExternalLink, Section } from "@/components/ui/primitives";
import { education, highlights, ratings } from "@/lib/content";

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements & Education" subtitle="Competitive programming, and where I studied.">
      <div className="mx-auto max-w-5xl space-y-6">
        <ul className="grid gap-6 sm:grid-cols-3">
          {ratings.map(({ platform, rank, rating, href }) => (
            <Card as="li" key={platform} className="reveal">
              <ExternalLink
                href={href}
                className="block rounded-lg p-5 sm:p-6"
              >
                <span className="flex items-center justify-between text-sm text-muted-foreground">
                  {platform}
                  <ArrowUpRight className="size-4 transition-colors group-hover:text-primary" aria-hidden />
                </span>
                <span className="mt-2 block text-2xl font-bold text-primary">{rank}</span>
                <span className="text-sm">Highest rating {rating}</span>
              </ExternalLink>
            </Card>
          ))}
        </ul>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="reveal p-5 sm:p-6">
            <h3 className="mb-4 text-base">Problem solving</h3>
            <ul className="space-y-2.5">
              {highlights.map((item) => (
                <li key={item} className="flex gap-3 text-sm">
                  <span aria-hidden className="text-primary">&gt;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card className="reveal p-5 sm:p-6">
            <h3 className="mb-4 flex items-center gap-3 text-base">
              <GraduationCap className="size-5 text-primary" aria-hidden />
              Education
            </h3>
            <p className="font-semibold">{education.school}</p>
            <p className="mt-2 text-sm">{education.degree}</p>
            <p className="text-sm">{education.focus}</p>
            <p className="mt-2 text-xs text-muted-foreground">{education.duration}</p>
          </Card>
        </div>
      </div>
    </Section>
  );
}
