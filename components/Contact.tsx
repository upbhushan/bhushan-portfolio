import { Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { buttonClass, Card, ExternalLink, Section } from "@/components/ui/primitives";
import { site } from "@/lib/content";

const iconBox = "rounded-md bg-primary/10 p-2.5";
const link = "inline-block py-1.5 text-sm font-medium break-all transition-colors duration-300 hover:text-primary";

export default function Contact() {
  const rows = [
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Github, label: "GitHub", value: "upbhushan", href: site.github },
    { icon: Linkedin, label: "LinkedIn", value: "bhushan-uparikar217", href: site.linkedin },
    { icon: MapPin, label: "Location", value: site.location },
  ];

  return (
    <Section id="contact" tinted title="Let's Connect" subtitle="The best way to reach me is email.">
      <div className="reveal mx-auto grid max-w-4xl gap-6 md:grid-cols-2 md:gap-8">
        <Card className="p-5 sm:p-6">
          <h3 className="mb-5 text-xl">Get in touch</h3>
          <ul className="space-y-4">
            {rows.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-3">
                <span className={iconBox}>
                  <Icon className="size-4 text-primary" aria-hidden />
                </span>
                <div>
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p>
                    {!href ? (
                      <span className="text-sm font-medium">{value}</span>
                    ) : href.startsWith("mailto:") ? (
                      <a href={href} className={link}>{value}</a>
                    ) : (
                      <ExternalLink href={href} className={link}>{value}</ExternalLink>
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="flex flex-col justify-center gap-4 p-5 text-center sm:p-6">
          <h3 className="text-xl">Building something with agents?</h3>
          <p className="text-sm text-muted-foreground">
            I like talking about backend engineering, LLM systems and system design. Send me a note, or start with my resume.
          </p>
          <div className="space-y-3 pt-2">
            <a href={`mailto:${site.email}`} className={`${buttonClass("primary")} w-full`}>
              <Mail className="size-3.5" aria-hidden />
              Send Me an Email
            </a>
            <a href={site.resume} download className={`${buttonClass("outline")} w-full`}>
              <Download className="size-3.5" aria-hidden />
              Download Resume
            </a>
          </div>
        </Card>
      </div>
    </Section>
  );
}
