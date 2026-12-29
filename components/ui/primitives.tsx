import type { ReactNode } from "react";

type ButtonVariant = "primary" | "outline";
type ButtonSize = "sm" | "lg";

export function buttonClass(variant: ButtonVariant = "primary", size: ButtonSize = "sm") {
  const base =
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-all duration-300";
  const variants = {
    primary: "bg-gradient-primary text-primary-foreground hover:shadow-glow hover:brightness-110",
    outline: "border bg-background hover:border-primary/50 hover:bg-accent",
  };
  const sizes = { sm: "h-11 px-4 text-xs sm:h-9", lg: "h-11 px-6 text-[15px]" };
  return `${base} ${variants[variant]} ${sizes[size]}`;
}

export function Badge({ children }: { children: ReactNode }) {
  return (
    <li className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium">
      {children}
    </li>
  );
}

export function BadgeList({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <Badge key={item}>{item}</Badge>
      ))}
    </ul>
  );
}

export function Card({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
}) {
  return (
    <Tag className={`border-glow border-glow-hover group rounded-lg bg-card ${className}`}>{children}</Tag>
  );
}

export function Section({
  id,
  title,
  subtitle,
  tinted = false,
  children,
}: {
  id: string;
  title: string;
  subtitle: string;
  tinted?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-16 md:py-20 ${tinted ? "bg-secondary/40" : ""}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal mb-10 text-center md:mb-12">
          <h2 id={`${id}-title`} className="mb-2 text-3xl">
            {title}
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground md:text-lg">{subtitle}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

export function ExternalLink({
  href,
  children,
  className,
  label,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>
      {children}
    </a>
  );
}
