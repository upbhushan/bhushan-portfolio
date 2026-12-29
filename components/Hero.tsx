import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import AgentTrace from "@/components/AgentTrace";
import { buttonClass, ExternalLink } from "@/components/ui/primitives";
import { hero, site } from "@/lib/content";

const social =
  "inline-flex size-11 items-center justify-center rounded-full bg-secondary/70 transition-all duration-300 hover:bg-accent hover:text-primary";

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-svh items-center overflow-hidden bg-gradient-hero">
      <div className="dot-grid absolute inset-0" aria-hidden />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 pt-24 pb-20 sm:px-6 lg:grid-cols-[1.25fr_1fr]">
        <div className="space-y-5 text-center lg:text-left">
          <h1 className="text-4xl leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
            <span className="bg-gradient-primary bg-clip-text text-transparent">{site.name}</span>
          </h1>
          <p className="text-lg font-medium text-muted-foreground md:text-xl">
            {site.role} @ {site.company}
          </p>
          <p className="mx-auto max-w-xl text-lg font-medium lg:mx-0">{hero.intro}</p>
          <p className="mx-auto max-w-xl leading-relaxed text-muted-foreground lg:mx-0">{hero.summary}</p>

          <div className="flex flex-col items-stretch justify-center gap-3 pt-3 sm:flex-row sm:items-center lg:justify-start">
            <a href="#projects" className={buttonClass("primary", "lg")}>
              View My Work
            </a>
            <a href={site.resume} target="_blank" rel="noopener" className={buttonClass("outline", "lg")}>
              <Download className="size-4" aria-hidden />
              Resume
            </a>
            <div className="flex justify-center gap-3 pt-2 sm:pt-0 sm:pl-2">
              <ExternalLink href={site.github} label="GitHub profile" className={social}>
                <Github className="size-5" aria-hidden />
              </ExternalLink>
              <ExternalLink href={site.linkedin} label="LinkedIn profile" className={social}>
                <Linkedin className="size-5" aria-hidden />
              </ExternalLink>
              <a href={`mailto:${site.email}`} aria-label="Email me" className={social}>
                <Mail className="size-5" aria-hidden />
              </a>
            </div>
          </div>
        </div>

        <AgentTrace />
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 p-2 text-muted-foreground hover:text-primary lg:block"
      >
        <ArrowDown className="size-5 animate-bounce" aria-hidden />
      </a>
    </section>
  );
}
