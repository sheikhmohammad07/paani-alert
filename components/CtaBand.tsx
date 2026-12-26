import { Icon } from "@/components/Icons";
import { ButtonLink, Eyebrow } from "@/components/ui";

export function CtaBand({
  eyebrow = "From broken to flowing",
  title = "No water point should stay broken for days.",
  accent = "Now everyone knows who to tell.",
  description = "See the Paani Alert experience for Saylani water points — and how the same workflow scales to city water services.",
}: {
  eyebrow?: string;
  title?: string;
  accent?: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-deep py-20 text-white sm:py-24">
      <div className="marine-grid pointer-events-none absolute inset-0 opacity-90" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-sky/15" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full border border-sky/10" />

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Eyebrow light icon="droplet">{eyebrow}</Eyebrow>
        <h2 className="mt-6 font-display text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-[1.07]">
          {title}{" "}
          <span className="serif-accent text-sky">{accent}</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-[1.02rem] leading-[1.75] text-white/70">
          {description}
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href="/request-demo" variant="coral" size="lg" icon="arrowUpRight">
            Request a demo
          </ButtonLink>
          <ButtonLink href="/how-it-works" variant="outlineLight" size="lg" icon="play">
            See how it works
          </ButtonLink>
        </div>
        <p className="mt-6 inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.09em] text-white/45">
          <Icon name="shield" size={13} className="text-mint" />
          Saylani first · Built to scale city-wide
        </p>
      </div>
    </section>
  );
}
