import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/Icons";

type ButtonVariant = "primary" | "coral" | "outline" | "outlineLight" | "subtle";
type ButtonSize = "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-white hover:bg-ocean shadow-[0_10px_28px_-12px_rgba(7,58,74,0.6)]",
  coral: "bg-coral text-white hover:bg-[#e25438] shadow-[0_10px_28px_-10px_rgba(240,100,73,0.55)]",
  outline: "border border-ink/18 bg-white/70 text-ink hover:border-ink/40 hover:bg-white",
  outlineLight: "border border-white/25 text-white hover:border-white/60 hover:bg-white/10",
  subtle: "bg-mist text-ink hover:bg-ice border border-ocean/10",
};

const sizes: Record<ButtonSize, string> = {
  md: "h-10 px-5 text-[0.875rem]",
  lg: "h-12 px-6 text-[0.95rem]",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName;
  external?: boolean;
  className?: string;
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure ${variants[variant]} ${sizes[size]} ${className}`;
  const inner = (
    <>
      {children}
      {icon ? <Icon name={icon} size={16} strokeWidth={2} /> : null}
    </>
  );

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}

export function Eyebrow({
  children,
  light = false,
  icon,
}: {
  children: ReactNode;
  light?: boolean;
  icon?: IconName;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.14em] ${
        light
          ? "border border-white/20 bg-white/8 text-sky"
          : "border border-ocean/15 bg-mist text-ocean"
      }`}
    >
      {icon ? <Icon name={icon} size={14} strokeWidth={2.2} /> : null}
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? <Eyebrow light={light}>{eyebrow}</Eyebrow> : null}
      <h2
        className={`mt-5 font-display text-[clamp(2.1rem,4.2vw,3.4rem)] font-bold leading-[1.08] ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title}{" "}
        {accent ? (
          <span className={`serif-accent ${light ? "text-sky" : "text-ocean"}`}>{accent}</span>
        ) : null}
      </h2>
      {description ? (
        <p
          className={`mt-5 max-w-2xl text-[1.05rem] leading-[1.75] ${
            align === "center" ? "mx-auto" : ""
          } ${light ? "text-white/70" : "text-muted"}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function StatusPill({
  tone,
  children,
}: {
  tone: "alert" | "progress" | "done" | "neutral";
  children: ReactNode;
}) {
  const tones = {
    alert: "bg-[#fff0ec] text-[#c8472e] border-[#f9d4ca]",
    progress: "bg-[#fff7e6] text-[#a86a05] border-[#f8e2b5]",
    done: "bg-[#e7f8f1] text-[#0f7c5b] border-[#c4ebdc]",
    neutral: "bg-ice text-ocean border-ocean/15",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.7rem] font-bold tracking-[0.02em] ${tones[tone]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          tone === "alert"
            ? "bg-coral"
            : tone === "progress"
              ? "bg-amber"
              : tone === "done"
                ? "bg-mint"
                : "bg-azure"
        }`}
      />
      {children}
    </span>
  );
}

export function DemoNote({
  className = "",
  children = "Illustrative figures · sample ticket",
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <p className={`font-mono text-[0.68rem] uppercase tracking-[0.08em] text-muted/75 ${className}`}>
      {children}
    </p>
  );
}
