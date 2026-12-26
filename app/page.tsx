import Link from "next/link";
import { HeroVisual } from "@/components/HeroVisual";
import { ProductPreviews } from "@/components/ProductPreviews";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBand } from "@/components/CtaBand";
import { Icon, type IconName } from "@/components/Icons";
import { ButtonLink, Eyebrow, SectionHeading, StatusPill } from "@/components/ui";

const steps: {
  number: string;
  icon: IconName;
  title: string;
  text: string;
  detail: string;
  tone: string;
}[] = [
  {
    number: "01",
    icon: "qr",
    title: "Report from a QR code or map",
    text: "Scan the plate on the water point, or drop a pin on the map. Pick the fault and add a photo in under a minute.",
    detail: "No app download · No phone number hunt",
    tone: "bg-[#fff0ec] text-coral",
  },
  {
    number: "02",
    icon: "wrench",
    title: "Assign the repair and follow it",
    text: "A ticket goes to the right zone coordinator, gets assigned to a technician, and stays visible until the fix is verified.",
    detail: "Reported → Assigned → On site → Fixed",
    tone: "bg-[#fff7e6] text-[#c6820d]",
  },
  {
    number: "03",
    icon: "chart",
    title: "See what breaks and how long it takes",
    text: "Managers get a clear picture of frequent faults, slow repairs, and the water points that keep coming back.",
    detail: "Fault types · Repair time · Repeat sites",
    tone: "bg-[#e7f8f1] text-mint",
  },
];

const bento: {
  icon: IconName;
  title: string;
  text: string;
  span?: string;
  bg: string;
  accent: string;
}[] = [
  {
    icon: "qr",
    title: "QR code + map reporting",
    text: "Two easy entry points for the same water point record — scan the plate on site, or find it on the zone map.",
    bg: "bg-white",
    accent: "bg-mist text-ocean",
  },
  {
    icon: "camera",
    title: "A photo with every report",
    text: "A picture of the leak, broken tap, or dry pump gives the technician a head start before they leave the depot.",
    bg: "bg-white",
    accent: "bg-[#fff0ec] text-coral",
  },
  {
    icon: "sparkles",
    title: "Gemini reads the photo",
    text: "Suggests the likely fault and parts needed from the photo, so coordinators can assign the right repair faster.",
    span: "sm:col-span-2",
    bg: "bg-[#fff9ee]",
    accent: "bg-amber text-white",
  },
  {
    icon: "route",
    title: "One ticket, start to finish",
    text: "Every handoff is on the record — who assigned it, who picked it up, when the fix was verified.",
    bg: "bg-white",
    accent: "bg-[#e7f8f1] text-mint",
  },
  {
    icon: "gauge",
    title: "Manager insights that actually help",
    text: "What breaks most, how long repairs take, and which points need preventive work before they fail again.",
    bg: "bg-white",
    accent: "bg-mist text-ocean",
  },
];

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden bg-deep text-white">
        <div className="marine-grid pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full border border-sky/10" />
        <div className="pointer-events-none absolute -left-20 bottom-16 h-72 w-72 rounded-full border border-sky/10" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-24 lg:pt-20">
          <div className="max-w-xl">
            <Eyebrow light icon="droplet">
              Saylani water points → City water services
            </Eyebrow>

            <h1 className="mt-7 font-display text-[clamp(2.75rem,5.6vw,4.6rem)] font-bold leading-[1.03]">
              Track <span className="serif-accent text-sky">every water point</span>, from
              fault to repair.
            </h1>

            <p className="mt-6 max-w-lg text-[1.08rem] leading-[1.75] text-white/72">
              A water point can stay broken for days when nobody knows who to tell.
              Paani Alert turns a QR scan or map pin into a tracked repair — with a photo,
              a clear owner, and a verified fix.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/how-it-works" variant="coral" size="lg" icon="arrowRight">
                See how it works
              </ButtonLink>
              <ButtonLink href="/request-demo" variant="outlineLight" size="lg" icon="arrowUpRight">
                Request a demo
              </ButtonLink>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-3 border-t border-white/12 pt-6 sm:grid-cols-4">
              {[
                { icon: "qr" as IconName, label: "QR or map" },
                { icon: "camera" as IconName, label: "Photo proof" },
                { icon: "wrench" as IconName, label: "Assigned fix" },
                { icon: "chart" as IconName, label: "Clear insights" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-white/70">
                  <Icon name={item.icon} size={16} className="text-sky" />
                  <span className="text-[0.78rem] font-semibold">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <HeroVisual />
        </div>

        <div className="relative border-t border-white/10 bg-white/4">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-4 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <span>Used first by Saylani water points</span>
            <span className="hidden h-1 w-1 rounded-full bg-coral sm:inline-block" />
            <span>Then ready for city water services</span>
          </div>
        </div>
      </section>

      {/* THE PROBLEM / BEFORE & AFTER */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Eyebrow icon="alert">Why it matters</Eyebrow>
            <h2 className="mt-6 font-display text-[clamp(2.1rem,4vw,3.3rem)] font-bold leading-[1.09]">
              A broken water point is a{" "}
              <span className="serif-accent text-coral">small problem</span> until nobody
              owns it.
            </h2>
            <p className="mt-5 text-[1rem] leading-[1.8] text-muted">
              Someone sees the leak. They don&apos;t know which office to call. The message
              gets passed along, the technician never sees the photo, and days pass while a
              whole block waits for water.
            </p>

            <div className="mt-8 space-y-3">
              {[
                { q: "Who do I tell?", icon: "bell" as IconName },
                { q: "Did anyone actually see it?", icon: "search" as IconName },
                { q: "Is it fixed yet?", icon: "clock" as IconName },
              ].map((item) => (
                <div
                  key={item.q}
                  className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#fff0ec] text-coral">
                    <Icon name={item.icon} size={17} />
                  </span>
                  <span className="font-display text-[0.95rem] font-bold text-ink">{item.q}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[24px] border border-[#f4d8d0] bg-[#fff6f3] p-6">
              <StatusPill tone="alert">Before</StatusPill>
              <h3 className="mt-5 font-display text-[1.25rem] font-bold text-ink">
                Word of mouth
              </h3>
              <ol className="mt-5 space-y-4 text-[0.88rem] leading-[1.6] text-muted">
                <li className="flex gap-3">
                  <span className="font-mono text-[0.75rem] font-bold text-coral">01</span>
                  Resident tells a neighbour, who tells a local contact
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-[0.75rem] font-bold text-coral">02</span>
                  No photo, no point ID, no way to check progress
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-[0.75rem] font-bold text-coral">03</span>
                  Repair drags on with no record of what happened
                </li>
              </ol>
              <div className="mt-7 border-t border-[#f4d8d0] pt-4 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#c8472e]">
                Days of silence
              </div>
            </div>

            <div className="rounded-[24px] border border-[#c4ebdc] bg-[#f2fbf7] p-6 sm:mt-8">
              <StatusPill tone="done">With Paani Alert</StatusPill>
              <h3 className="mt-5 font-display text-[1.25rem] font-bold text-ink">
                One tracked ticket
              </h3>
              <ol className="mt-5 space-y-4 text-[0.88rem] leading-[1.6] text-muted">
                <li className="flex gap-3">
                  <span className="font-mono text-[0.75rem] font-bold text-mint">01</span>
                  QR scan or map pin opens a report with a photo
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-[0.75rem] font-bold text-mint">02</span>
                  Coordinator assigns a technician from one queue
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-[0.75rem] font-bold text-mint">03</span>
                  Everyone sees the status until the fix is verified
                </li>
              </ol>
              <div className="mt-7 border-t border-[#c4ebdc] pt-4 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#0f7c5b]">
                Clear from fault to fix
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THREE MUST-HAVES */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="The three essentials"
              title="From first report to"
              accent="lasting fix."
              description="Everything the system needs to do — built around the real journey of a broken water point."
            />
            <ButtonLink href="/how-it-works" variant="subtle" icon="arrowRight">
              Full walkthrough
            </ButtonLink>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="group relative flex flex-col rounded-[24px] border border-line bg-paper p-7 transition-all hover:-translate-y-1 hover:border-ocean/25 hover:shadow-[0_22px_50px_-34px_rgba(4,43,56,0.5)]"
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-2xl ${step.tone}`}
                  >
                    <Icon name={step.icon} size={22} />
                  </span>
                  <span className="font-display text-[2.5rem] font-bold leading-none text-ink/10">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-7 font-display text-[1.32rem] font-bold leading-[1.2] text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 flex-1 text-[0.92rem] leading-[1.7] text-muted">
                  {step.text}
                </p>
                <p className="mt-6 border-t border-line pt-4 font-mono text-[0.68rem] text-ocean">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE PRODUCT PREVIEW */}
      <section id="preview" className="bg-ice py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Inside Paani Alert"
            title="See the same fault through"
            accent="three views."
            description="Try the tabs below: report it with a photo, follow the repair ticket, and see what managers learn from the data."
            align="center"
          />
          <div className="mt-12">
            <ProductPreviews />
          </div>
          <div className="mt-6 text-center">
            <Link
              href="/features"
              className="inline-flex items-center gap-1.5 text-[0.88rem] font-bold text-ocean hover:text-ink"
            >
              Explore every feature <Icon name="arrowRight" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURE BENTO */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Built for the field"
            title="Practical tools, not"
            accent="extra paperwork."
            description="Each piece exists to remove one delay between noticing a broken water point and getting water flowing again."
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bento.map((item) => (
              <div
                key={item.title}
                className={`rounded-[22px] border border-line p-6 ${item.bg} ${item.span ?? ""}`}
              >
                <span
                  className={`grid h-11 w-11 place-items-center rounded-xl ${item.accent}`}
                >
                  <Icon name={item.icon} size={21} />
                </span>
                <h3 className="mt-5 font-display text-[1.12rem] font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-lg text-[0.9rem] leading-[1.7] text-muted">
                  {item.text}
                </p>
                {item.icon === "sparkles" ? (
                  <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-amber/25 bg-white px-2.5 py-1 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.08em] text-[#a86a05]">
                    Bonus · AI photo triage
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROLLOUT PATHWAY */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Where it starts, where it goes"
            title="Saylani first."
            accent="Then the whole city."
            description="Start with a focused network of water points, prove the repair loop, and extend the same workflow city-wide."
            align="center"
          />

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-[26px] bg-ink p-8 text-white sm:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-sky/20" />
              <div className="pointer-events-none absolute -right-6 -top-6 h-40 w-40 rounded-full border border-sky/15" />
              <Eyebrow light icon="droplet">Phase 01 · Used first by</Eyebrow>
              <h3 className="mt-6 font-display text-[2rem] font-bold leading-[1.1]">
                Saylani water points
              </h3>
              <p className="mt-4 max-w-md text-[0.95rem] leading-[1.75] text-white/70">
                QR plates on each point, a simple photo report, and one coordinator queue.
                Field teams know what failed before they head out, and every repair closes
                with proof.
              </p>
              <ul className="mt-7 space-y-2.5 text-[0.88rem] text-white/85">
                {[
                  "Point-level QR codes and map pins",
                  "Photo reports with suggested fault",
                  "Coordinator assignment and repair timeline",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Icon name="check" size={16} className="text-mint" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ButtonLink href="/for-saylani" variant="outlineLight" icon="arrowRight">
                  Explore the Saylani rollout
                </ButtonLink>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[26px] border border-line bg-paper p-8 sm:p-10">
              <div className="pointer-events-none absolute -right-12 -bottom-12 h-52 w-52 rounded-full border border-ocean/12" />
              <Eyebrow icon="building">Phase 02 · Then ready for</Eyebrow>
              <h3 className="mt-6 font-display text-[2rem] font-bold leading-[1.1] text-ink">
                City water services
              </h3>
              <p className="mt-4 max-w-md text-[0.95rem] leading-[1.75] text-muted">
                The same core ticket, multiplied across zones and teams. City managers get
                service-level reporting, repeat-fault detection, and a transparent view of
                what is fixed and what is still waiting.
              </p>
              <ul className="mt-7 space-y-2.5 text-[0.88rem] text-ink/85">
                {[
                  "Multi-zone teams and department routing",
                  "Repair time targets and overdue alerts",
                  "Public-facing status for reported points",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Icon name="check" size={16} className="text-mint" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ButtonLink href="/for-cities" variant="primary" icon="arrowRight">
                  Explore city-scale view
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-mist/60 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Questions"
              title="Good questions,"
              accent="straight answers."
              description="How reporting works, where Gemini fits, and how a single water point becomes a city-wide system."
            />
            <div className="mt-7">
              <ButtonLink href="/request-demo" variant="subtle" icon="arrowUpRight">
                Ask about your water network
              </ButtonLink>
            </div>
          </div>
          <FaqAccordion />
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
