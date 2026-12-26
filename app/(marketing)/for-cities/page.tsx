import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Icon, type IconName } from "@/components/Icons";
import { ButtonLink, Eyebrow, SectionHeading, StatusPill } from "@/components/ui";

export const metadata: Metadata = {
  title: "For city water services",
  description:
    "How Paani Alert scales from Saylani water points to city-wide water services with zones, teams, service targets, and public transparency.",
};

const layers: {
  level: string;
  title: string;
  text: string;
  icon: IconName;
  detail: string;
  color: string;
}[] = [
  {
    level: "Street level",
    title: "Anyone can report",
    text: "A QR plate or a map pin opens the same simple report with a photo. No app, no call centre queue, no need to know the department name.",
    icon: "qr",
    detail: "Residents · Passersby · Field staff",
    color: "bg-[#fff0ec] text-coral",
  },
  {
    level: "Zone level",
    title: "Coordinators own the fix",
    text: "Each zone has its own queue, technician roster, and target times. Gemini's photo suggestion helps route the right crew with the right parts.",
    icon: "users",
    detail: "Zone desks · Maintenance teams",
    color: "bg-mist text-ocean",
  },
  {
    level: "City level",
    title: "Managers see the pattern",
    text: "City operations get one view of repair times, overdue tickets, repeat-fault points, and the fault types costing the most crew hours.",
    icon: "chart",
    detail: "Operations · Planning · Leadership",
    color: "bg-[#e7f8f1] text-mint",
  },
];

const gains: {
  icon: IconName;
  title: string;
  text: string;
  tone: string;
}[] = [
  {
    icon: "clock",
    title: "Service targets you can actually see",
    text: "Track how long each ticket has been open against a target time, and spot the zones where repairs are slipping before they pile up.",
    tone: "bg-[#fff7e6] text-[#c6820d]",
  },
  {
    icon: "route",
    title: "Fix repeat faults, not just symptoms",
    text: "When the same water point fails three times in a month, the data shows it — making preventive replacement an easy decision.",
    tone: "bg-[#fff0ec] text-coral",
  },
  {
    icon: "layers",
    title: "Balanced crew workloads",
    text: "Assign by zone and availability instead of whoever answers the phone first, with every job's photo and history attached.",
    tone: "bg-mist text-ocean",
  },
  {
    icon: "globe",
    title: "Public confidence through visibility",
    text: "A reported fault has a ticket and a status. People can see that their water point is known, assigned, and being fixed.",
    tone: "bg-[#e7f8f1] text-mint",
  },
];

const pathway = [
  { label: "Water points", pilot: "Saylani network", city: "All city zones" },
  { label: "Reporting", pilot: "QR plates + zone map", city: "QR + map + public entry" },
  { label: "Assignment", pilot: "Zone coordinators", city: "Department & crew routing" },
  { label: "Service targets", pilot: "Basic repair tracking", city: "Per-zone time targets" },
  { label: "Insights", pilot: "Fault types & repair time", city: "City-wide trends & planning" },
];

export default function ForCitiesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Then ready for city water services"
        title="One water point workflow,"
        accent="city-wide."
        description="What starts with a focused network of Saylani water points becomes a civic service layer for every zone: clearer reports, faster assignment, and honest repair data."
        aside={
          <div className="rounded-2xl border border-white/15 bg-white/6 p-5">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-sky">
              Built to scale by
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Zone", "Team", "Water point", "Ticket"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/20 bg-white/8 px-3 py-1.5 text-[0.76rem] font-semibold text-white/85"
                >
                  {item}
                </span>
              ))}
            </div>
            <p className="mt-4 text-[0.8rem] leading-[1.6] text-white/55">
              The same ticket travels from a street QR scan to a city operations dashboard.
            </p>
          </div>
        }
      />

      {/* LAYERS */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="How it scales"
            title="Same simple loop,"
            accent="three levels of ownership."
            description="Adding zones doesn't complicate the reporter's job — it gives each layer of the city exactly the view it needs."
          />

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {layers.map((item) => (
              <div
                key={item.level}
                className="flex flex-col rounded-[24px] border border-line bg-white p-7"
              >
                <div className="flex items-center justify-between">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl ${item.color}`}>
                    <Icon name={item.icon} size={22} />
                  </span>
                  <span className="font-mono text-[0.66rem] uppercase tracking-[0.1em] text-muted">
                    {item.level}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[1.28rem] font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-[0.9rem] leading-[1.75] text-muted">
                  {item.text}
                </p>
                <p className="mt-6 border-t border-line pt-4 font-mono text-[0.68rem] text-ocean">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GAINS */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="For city operations"
            title="Fewer blind spots,"
            accent="better decisions."
            description="Repair data isn't just a record of what happened. It tells the city where to put the next crew, the next spare parts order, and the next preventive fix."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {gains.map((item) => (
              <div
                key={item.title}
                className="flex gap-5 rounded-[24px] border border-line bg-paper p-7"
              >
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${item.tone}`}>
                  <Icon name={item.icon} size={22} />
                </span>
                <div>
                  <h3 className="font-display text-[1.12rem] font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.9rem] leading-[1.75] text-muted">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PATHWAY TABLE */}
      <section className="bg-ice py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="text-center">
            <Eyebrow icon="route">From pilot to city-wide</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.1] text-ink">
              Start with Saylani.{" "}
              <span className="serif-accent text-ocean">Grow to the city.</span>
            </h2>
          </div>

          <div className="mt-10 overflow-hidden rounded-[24px] border border-line bg-white">
            <div className="grid grid-cols-[1fr_1fr_1fr] bg-ink px-5 py-4 text-white sm:px-7">
              <span className="font-mono text-[0.66rem] uppercase tracking-[0.1em] text-white/55">
                Capability
              </span>
              <span className="font-mono text-[0.66rem] uppercase tracking-[0.1em] text-sky">
                Saylani first
              </span>
              <span className="font-mono text-[0.66rem] uppercase tracking-[0.1em] text-sky">
                City water services
              </span>
            </div>
            {pathway.map((row, i) => (
              <div
                key={row.label}
                className={`grid grid-cols-[1fr_1fr_1fr] items-center px-5 py-4 text-[0.85rem] sm:px-7 ${
                  i !== pathway.length - 1 ? "border-b border-line" : ""
                }`}
              >
                <span className="font-display font-bold text-ink">{row.label}</span>
                <span className="text-muted">{row.pilot}</span>
                <span className="font-semibold text-ocean">{row.city}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-line bg-white px-6 py-5 sm:flex-row">
            <div className="flex items-center gap-3">
              <StatusPill tone="done">One platform</StatusPill>
              <p className="text-[0.9rem] font-semibold text-ink">
                Every ticket created in the pilot stays meaningful at city scale.
              </p>
            </div>
            <ButtonLink href="/request-demo" variant="coral" icon="arrowUpRight">
              Request a demo
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="City ready"
        title="Make every water point"
        accent="accountable and visible."
        description="Explore how Paani Alert moves from a Saylani pilot to a city-wide repair network."
      />
    </main>
  );
}
