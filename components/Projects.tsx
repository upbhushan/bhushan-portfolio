import { ExternalLink as ExternalIcon, Github } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import { BadgeList, buttonClass, Card, ExternalLink, Section } from "@/components/ui/primitives";
import { caseStudies, personalProjects } from "@/lib/content";

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Featured Projects"
      subtitle="Case studies from my work at IndiaMART. The code is private, so I explain the engineering here."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:gap-8 xl:grid-cols-3">
        {caseStudies.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <h3 className="mt-16 mb-6 text-center text-xl">Personal projects</h3>
      <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
        {personalProjects.map((project) => (
          <Card key={project.title} as="article" className="reveal flex flex-col gap-4 p-5 sm:p-6">
            <h4 className="text-base transition-colors duration-300 group-hover:text-primary">{project.title}</h4>
            <p className="text-sm">{project.description}</p>
            <BadgeList items={project.technologies} label="Technologies" />
            <div className="mt-auto flex gap-2">
              <ExternalLink
                href={project.code}
                label={`${project.title} source code`}
                className={`${buttonClass("outline")} flex-1`}
              >
                <Github className="size-3.5" aria-hidden />
                Code
              </ExternalLink>
              {project.live && (
                <ExternalLink
                  href={project.live}
                  label={`${project.title} live demo`}
                  className={`${buttonClass("primary")} flex-1`}
                >
                  <ExternalIcon className="size-3.5" aria-hidden />
                  Live Demo
                </ExternalLink>
              )}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
