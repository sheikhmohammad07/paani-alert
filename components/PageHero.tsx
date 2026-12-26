import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/Icons";
import { Eyebrow } from "@/components/ui";

export function PageHero({
  eyebrow,
  title,
  accent,
  description,
  aside,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-deep text-white">
      <div className="marine-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-sky/15" />
      <div className="pointer-events-none absolute -right-44 -top-44 h-[480px] w-[480px] rounded-full border border-sky/10" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-white/50 transition-colors hover:text-sky"
        >
          <Icon name="arrowRight" size={13} className="rotate-180" />
          Back to home
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <Eyebrow light icon="droplet">{eyebrow}</Eyebrow>
            <h1 className="mt-6 font-display text-[clamp(2.5rem,5vw,4.1rem)] font-bold leading-[1.06]">
              {title}{" "}
              {accent ? <span className="serif-accent text-sky">{accent}</span> : null}
            </h1>
            <p className="mt-6 max-w-2xl text-[1.05rem] leading-[1.75] text-white/72">
              {description}
            </p>
          </div>
          {aside ? <div className="lg:pb-1">{aside}</div> : null}
        </div>
      </div>
    </section>
  );
}
