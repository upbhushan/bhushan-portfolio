import { Section } from "@/components/ui/primitives";
import { about } from "@/lib/content";

export default function About() {
  return (
    <Section id="about" title="About" subtitle="Backend engineer working on production AI systems.">
      <div className="reveal mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:gap-14">
        <div className="space-y-4">
          {about.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <dl className="space-y-6 border-primary/25 md:border-l md:pl-10">
          {about.principles.map(({ title, text }) => (
            <div key={title}>
              <dt className="font-semibold text-primary">{title}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
