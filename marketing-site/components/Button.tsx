import Link from "next/link";
import clsx from "clsx";

type Variant = "creative" | "tech" | "neutral" | "outline" | "ghost" | "dual";

type Props = {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;   // optional escape hatch
  target?: React.HTMLAttributeAnchorTarget;
  rel?: string;
};

export default function Button({
  href,
  onClick,
  children,
  variant = "creative",
  className,
  target,
  rel,
}: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-md font-medium px-4 py-2 transition-all duration-300 ease-out hover:scale-105 active:scale-95";

  // Simple, single-element variants
  const simpleStyles: Record<Exclude<Variant, "dual">, string> = {
    creative: "bg-ember text-bark hover:shadow-glowEmber",
    tech: "bg-mist text-bark hover:shadow-glowMist",
    neutral: "bg-bark text-neutral-100 border border-neutral-700 hover:border-neutral-500",
    outline: "border border-neutral-700 hover:border-neutral-500 text-neutral-200",
    ghost: "text-neutral-200 hover:text-white",
  };

  // Render the 'dual' variant (neutral body + top accent bar: ember→mist)
  if (variant === "dual") {
    const Inner = href
      ? ({ children }: { children: React.ReactNode }) => (
          <Link
            href={href}
            target={target}
            rel={rel}
            className={clsx(
              base,
              "bg-bark text-neutral-100 border border-neutral-700 hover:border-neutral-500",
              className
            )}
          >
            {children}
          </Link>
        )
      : ({ children }: { children: React.ReactNode }) => (
          <button
            onClick={onClick}
            className={clsx(
              base,
              "bg-bark text-neutral-100 border border-neutral-700 hover:border-neutral-500",
              className
            )}
          >
            {children}
          </button>
        );

    return (
      <span className="relative inline-block">
        <span className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-ember to-mist rounded-t-md" />
        <Inner>{children}</Inner>
      </span>
    );
  }

  // Render simple variants
  const classes = clsx(base, simpleStyles[variant], className);

  if (href) return <Link href={href} target={target} rel={rel} className={classes}>{children}</Link>;
  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
