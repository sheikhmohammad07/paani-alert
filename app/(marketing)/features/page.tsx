import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProductPreviews } from "@/components/ProductPreviews";
import { CtaBand } from "@/components/CtaBand";
import { Icon, type IconName } from "@/components/Icons";
import { ButtonLink, Eyebrow, SectionHeading, StatusPill } from "@/components/ui";

export const metadata: Metadata = {
  title: "Features",
  description:
    "QR and map reporting, photo evidence, repair assignment and tracking, manager analytics, and Gemini photo triage in Paani Alert.",
};

const features: {
  icon: IconName;
  tag: string;
  title: string;
  text: string;
  points: string[];
  color: string;
}[] = [
  {
    icon: "qr",
    tag: "Must have · 01",
    title: "QR code reporting",
    text: "A weather-resistant QR plate on each water point opens a mobile report form in seconds. The point ID and zone are filled in automatically, so even a first-time reporter gets it right.",
    points: ["Works in any phone camera", "No app or account required", "Point identity is never guessed"],
    color: "bg-mist text-ocean",
  },
  {
    icon: "mapPin",
    tag: "Must have · 01",
    title: "Map-based reporting",
    text: "Not every point has a plate yet. Anyone can open the zone map, find the nearest water point, drop a pin, and file the same report with the same tracking.",
    points: ["Color-coded status pins", "Flowing / in repair / fault at a glance", "A bridge until all QR plates are up"],
    color: "bg-[#fff0ec] text-coral",
  },
  {
    icon: "camera",
    tag: "Must have · 01",
    title: "Photo with every fault",
    text: "A single photo tells a technician more than a paragraph. Reporters capture the leak, burst pipe, or dry outlet right where it is happening.",
    points: ["Multiple photos supported", "Attached to the permanent ticket", "Before-and-after proof of repair"],
    color: "bg-[#fff7e6] text-[#c6820d]",
  },
  {
    icon: "route",
    tag: "Must have · 02",
    title: "Assignment & repair tracking",
    text: "Coordinators assign a technician from one queue. The ticket moves through clear statuses until someone verifies the water is flowing again.",
    points: ["Zone-based routing", "Named technician and target time", "Full timestamped activity trail"],
    color: "bg-[#e7f8f1] text-mint",
  },
  {
    icon: "gauge",
    tag: "Must have · 03",
    title: "Manager dashboards",
    text: "Roll every ticket up into what actually matters: what breaks most, how long repairs take, which crews are overloaded, and which points keep failing.",
    points: ["Fault-type breakdown", "Median repair time over time", "Repeat-fault and overdue views"],
    color: "bg-mist text-ocean",
  },
  {
    icon: "bell",
    tag: "Keeping people close",
    title: "Status for everyone involved",
    text: "Reporters see when their fault is picked up and fixed. Coordinators see what needs attention now. Managers see the trend across zones.",
    points: ["No status-chasing calls", "Clear next action per role", "Closure confirmed with evidence"],
    color: "bg-[#fff0ec] text-coral",
  },
];

export default function FeaturesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Everything in one place"
        title="Built around the"
        accent="real repair."
        description="From the moment someone spots a broken water point to the moment a manager sees why it broke, every feature serves the same loop."
        aside={
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Report", value: "QR + map + photo" },
              { label: "Follow", value: "Assign → verify" },
              { label: "Learn", value: "Faults + repair time" },
              { label: "Bonus", value: "Gemini photo read" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/15 bg-white/6 p-4">
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.1em] text-sky">
                  {item.label}
                </p>
                <p className="mt-1.5 font-display text-[0.9rem] font-bold text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        }
      />

      {/* GEMINI SPOTLIGHT */}
      <section className="bg-[#fff9ee] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <Eyebrow icon="sparkles">Bonus · Gemini photo triage</Eyebrow>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.1] text-ink">
              Let Gemini read the photo and{" "}
              <span className="serif-accent text-[#c6820d]">suggest the likely fault.</span>
            </h2>
            <p className="mt-5 text-[1rem] leading-[1.8] text-muted">
              A reporter doesn&apos;t need to know the difference between a worn valve and a
              cracked main line. Gemini looks at the attached photo, describes what is
              visible, and suggests the probable fault and parts — giving the coordinator a
              head start before assigning a crew.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Photo → likely fault", "Suggested parts", "Coordinator confirms"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-amber/30 bg-white px-3 py-1.5 text-[0.78rem] font-semibold text-[#a86a05]"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-7">
              <ButtonLink href="/#preview" variant="primary" icon="arrowRight">
                See the suggestion in the product tour
              </ButtonLink>
            </div>
          </div>

          <div className="rounded-[26px] border border-amber/25 bg-white p-6 shadow-[0_24px_60px_-40px_rgba(180,110,10,0.4)] sm:p-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-amber text-white">
                  <Icon name="sparkles" size={18} />
                </span>
                <div>
                  <p className="font-display text-[0.9rem] font-bold text-ink">
                    Gemini photo read
                  </p>
                  <p className="font-mono text-[0.62rem] text-muted">Ticket PA-2481 · WP-1042</p>
                </div>
              </div>
              <StatusPill tone="progress">Suggestion</StatusPill>
            </div>

            <div className="mt-5 rounded-2xl border border-line bg-paper p-4">
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.1em] text-muted">
                What the photo shows
              </p>
              <p className="mt-2 text-[0.88rem] leading-[1.65] text-ink">
                Water spraying steadily from the outlet valve while the surrounding pipe
                joints appear intact. Pressure drop reported across the block.
              </p>
            </div>

            <div className="mt-3 rounded-2xl border border-sky/30 bg-ice p-4">
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.1em] text-ocean">
                Likely fault
              </p>
              <p className="mt-2 font-display text-[1.12rem] font-bold text-ink">
                Damaged valve assembly
              </p>
              <p className="mt-1 text-[0.82rem] text-muted">
                Suggested kit: outlet valve + seal · Not a main-line burst
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
              <span className="font-mono text-[0.64rem] text-muted">
                AI assists · human decides
              </span>
              <span className="inline-flex items-center gap-1.5 text-[0.8rem] font-bold text-ocean">
                Confirm & assign <Icon name="arrowRight" size={15} />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE INDEX */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="The full toolkit"
            title="Six features that close"
            accent="the loop."
            description="Everything is tied to one water point record, so a report never becomes a loose message."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-[24px] border border-line bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-[0_22px_50px_-36px_rgba(4,43,56,0.45)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl ${item.color}`}>
                    <Icon name={item.icon} size={22} />
                  </span>
                  <span className="font-mono text-[0.64rem] uppercase tracking-[0.08em] text-muted">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[1.2rem] font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-[0.9rem] leading-[1.75] text-muted">
                  {item.text}
                </p>
                <ul className="mt-6 space-y-2 border-t border-line pt-5">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-[0.8rem] font-semibold text-ink/85">
                      <Icon name="check" size={14} className="text-mint" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PREVIEW */}
      <section className="bg-ice py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="See it in action"
            title="Three screens,"
            accent="one connected story."
            description="Switch between reporting, tracking, and manager insights — all built from the same illustrative water point fault."
            align="center"
          />
          <div className="mt-12">
            <ProductPreviews />
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="See it for your network"
        title="Built to keep water"
        accent="flowing, visibly."
        description="Let's walk through the reporting, assignment, and manager views together."
      />
    </main>
  );
}
