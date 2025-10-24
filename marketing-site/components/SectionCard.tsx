// components/SectionCard.tsx
import Link from "next/link";
import Button from "./Button";

type Props = {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
  primaryCta?: { href: string; label: string; variant?: "creative" | "tech" | "neutral" | "ghost" | "dual" };
  secondaryCta?: { href: string; label: string; variant?: "creative" | "tech" | "neutral" | "ghost" | "dual" };
};

export default function SectionCard({
  eyebrow,
  title,
  children,
  primaryCta,
  secondaryCta,
}: Props) {
  return (
    <section className="rounded-2xl border border-barkSurface bg-bark/60 px-6 py-7 md:px-8 md:py-9 shadow-glowNeutral hover:shadow-lg transition-shadow duration-300">
      {eyebrow ? (
        <p className="text-xs tracking-wide uppercase text-neutral-400 mb-2">{eyebrow}</p>
      ) : null}
      <h2 className="text-xl md:text-2xl font-semibold mb-3">{title}</h2>
      <div className="prose prose-invert prose-sm max-w-none text-neutral-200">
        {children}
      </div>

      {(primaryCta || secondaryCta) && (
        <div className="mt-5 flex flex-wrap gap-3">
          {primaryCta ? (
            <Button href={primaryCta.href} variant={primaryCta.variant ?? "tech"}>
              {primaryCta.label}
            </Button>
          ) : null}
          {secondaryCta ? (
            <Button href={secondaryCta.href} variant={secondaryCta.variant ?? "neutral"}>
              {secondaryCta.label}
            </Button>
          ) : null}
        </div>
      )}
    </section>
  );
}
