import { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { HeroIn, ParallaxWatermark, Reveal } from "@/components/motion";

/** The signature mark: a small triangular peak lifted from the "A" in the
 * Sky Accelerate Group wordmark. Reused as a bullet, divider and hero
 * watermark rather than a decorative reference code. */
export function Chevron({
  className = "h-2.5 w-2.5",
  tone = "ink",
}: {
  className?: string;
  tone?: "ink" | "paper" | "steel";
}) {
  const color =
    tone === "paper" ? "bg-paper" : tone === "steel" ? "bg-steel" : "bg-ink";
  return <span className={`${className} ${color} mark-chevron inline-block shrink-0`} />;
}

export function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p className={light ? "eyebrow-light" : "eyebrow"}>
      <Chevron tone={light ? "steel" : "ink"} />
      {children}
    </p>
  );
}

/** Thin right arrow for buttons and text links. Inside a `.group` it
 * nudges right on hover. */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 10"
      className={`h-2.5 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 ${className}`}
    >
      <path d="M0 5h14M10 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

/** "View all" style link that sits on the heading row of a section. */
export function ViewAllLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="link-arrow group shrink-0">
      {children}
      <Arrow />
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
  className = "mb-12 md:mb-14",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  /** Spacing below the heading; pass "" when a parent row owns it. */
  className?: string;
}) {
  return (
    <Reveal className={className}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={`text-3xl md:text-[2.625rem] md:leading-[1.1] mt-5 ${light ? "text-paper" : ""}`}>
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 max-w-2xl text-[17px] leading-relaxed ${
            light ? "text-paper/65" : "text-graphite"
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="relative bg-navy-800 text-paper overflow-hidden">
      {/* Faint oversized chevron watermark, bleeding off the edge — drifts
          slowly on scroll for a subtle parallax touch. */}
      <ParallaxWatermark className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] bg-paper/[0.035] mark-chevron" />
      {/* Subtle depth: a light falloff from the top-left. */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(250,248,244,0.06),transparent_60%)]" />
      <div className="container-content relative py-20 md:py-28">
        <HeroIn>
          <Eyebrow light>{eyebrow}</Eyebrow>
        </HeroIn>
        <HeroIn delay={0.08}>
          <h1 className="text-4xl md:text-[3.5rem] md:leading-[1.05] max-w-3xl mt-6">{title}</h1>
        </HeroIn>
        <HeroIn delay={0.16}>
          <p className="text-paper/70 text-[17px] mt-6 max-w-xl leading-relaxed">{subtitle}</p>
        </HeroIn>
      </div>
    </section>
  );
}

export function NoteBox({ children }: { children: ReactNode }) {
  return (
    <Reveal className="border border-steel-line bg-paper-dim px-6 py-5 flex gap-4">
      <Chevron className="h-3 w-3 mt-1.5" tone="steel" />
      <p className="text-sm text-graphite leading-relaxed">{children}</p>
    </Reveal>
  );
}
