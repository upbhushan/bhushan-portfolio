import { Activity, Brain, Code, Database, Server, Wrench } from "lucide-react";
import { BadgeList, Card, Section } from "@/components/ui/primitives";
import { skills } from "@/lib/content";

const icons = { code: Code, server: Server, brain: Brain, database: Database, activity: Activity, wrench: Wrench };

export default function Skills() {
  return (
    <Section id="skills" tinted title="Skills" subtitle="Tools I have used at work and in my own projects.">
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skills.map(({ category, icon, items }) => {
          const Icon = icons[icon];
          return (
            <Card key={category} className="reveal space-y-4 p-5 sm:p-6">
              <h3 className="flex items-center gap-3 text-base transition-colors duration-300 group-hover:text-primary">
                <span className="rounded-md bg-primary/10 p-1.5">
                  <Icon className="size-4 text-primary" aria-hidden />
                </span>
                {category}
              </h3>
              <BadgeList items={items} label={category} />
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
