import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Icon, type IconName } from "@/components/Icons";
import { ButtonLink, SectionHeading, StatusPill } from "@/components/ui";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Follow the full Paani Alert repair loop: report from a QR code or map, triage with a photo, assign a technician, follow progress, and verify the fix.",
};

const lifecycle: {
  step: string;
  icon: IconName;
  title: string;
  subtitle: string;
  description: string;
  artifacts: string[];
  tone: string;
  pill: "alert" | "progress" | "done" | "neutral";
}[] = [
  {
    step: "01",
    icon: "qr",
    title: "Scan or drop a pin",
    subtitle: "Seconds, from the street",
    description:
      "Every water point has a QR plate with a point ID. Scan it with any phone camera, or find the point on the map and tap it. No login, no app install, no guessing which office to call.",
    artifacts: ["Point ID + zone", "Exact location", "Opened in a browser"],
    tone: "bg-[#fff0ec] text-coral",
    pill: "alert",
  },
  {
    step: "02",
    icon: "camera",
    title: "Add a photo and fault",
    subtitle: "Show, don't just describe",
    description:
      "Pick what happened — leaking pipe, low pressure, broken tap, pump not working — and attach a photo. Gemini reads the image and suggests the likely fault to help the coordinator route the right crew.",
    artifacts: ["Photo evidence", "Fault category", "Gemini suggestion"],
    tone: "bg-[#fff7e6] text-[#c6820d]",
    pill: "progress",
  },
  {
    step: "03",
    icon: "users",
    title: "Assign the repair",
    subtitle: "One clear owner",
    description:
      "The report becomes a ticket in the zone coordinator's queue. They confirm the suggested fault, assign a technician, and set a target time. The ticket carries the photo and location all the way to the field.",
    artifacts: ["Ticket number", "Assigned technician", "Target fix time"],
    tone: "bg-mist text-ocean",
    pill: "neutral",
  },
  {
    step: "04",
    icon: "wrench",
    title: "Follow it on site",
    subtitle: "Visible at every handoff",
    description:
      "Status moves from Assigned to On site to Repair in progress. Notes and photos from the field attach to the same ticket, so nobody has to chase updates over the phone.",
    artifacts: ["Status timeline", "Field notes", "Live status for reporter"],
    tone: "bg-[#fff7e6] text-[#c6820d]",
    pill: "progress",
  },
  {
    step: "05",
    icon: "checkCircle",
    title: "Verify and close",
    subtitle: "Water is flowing again",
    description:
      "The technician marks the job done with an after-photo. The coordinator verifies flow at the point, closes the ticket, and the repair time is recorded for manager insights.",
    artifacts: ["After-photo proof", "Repair duration", "Added to manager data"],
    tone: "bg-[#e7f8f1] text-mint",
    pill: "done",
  },
];

const roles: {
  icon: IconName;
  role: string;
  who: string;
  does: string;
  sees: string;
  color: string;
}[] = [
  {
    icon: "droplet",
    role: "Resident or passerby",
    who: "Anyone who notices a broken water point",
    does: "Scans the QR code or picks the point on the map, adds a photo, and submits.",
    sees: "A ticket number and status updates until the water is back.",
    color: "bg-[#fff0ec] text-coral",
  },
  {
    icon: "clipboard",
    role: "Zone coordinator",
    who: "Saylani / city water operations lead",
    does: "Reviews incoming reports, confirms the fault, and assigns the right technician.",
    sees: "One queue of open tickets sorted by urgency and time open.",
    color: "bg-mist text-ocean",
  },
  {
    icon: "wrench",
    role: "Field technician",
    who: "Repair crew on the ground",
    does: "Works the assigned ticket with photo, point ID, and location already in hand.",
    sees: "Today's jobs, notes from the report, and a simple way to close with proof.",
    color: "bg-[#fff7e6] text-[#c6820d]",
  },
  {
    icon: "chart",
    role: "Programme manager",
    who: "Leadership across zones",
    does: "Uses repair data to plan spare parts, crew placement, and preventive work.",
    sees: "What breaks most, how long repairs take, and repeat-fault points.",
    color: "bg-[#e7f8f1] text-mint",
  },
];

export default function HowItWorksPage() {
  return (
    <main>
      <PageHero
        eyebrow="The repair loop"
        title="From a broken tap to"
        accent="a verified fix."
        description="Five steps connect the person who spots a fault to the team that fixes it — with one ticket that never gets lost in a phone call."
        aside={
          <div className="rounded-2xl border border-white/15 bg-white/6 p-5">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-sky">
              The entire journey
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {["Report", "Triage", "Assign", "Repair", "Verify"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/15 bg-white/8 px-3 py-1 text-[0.72rem] font-semibold text-white/85"
                >
                  {item}
                </span>
              ))}
            </div>
            <p className="mt-4 text-[0.78rem] leading-[1.6] text-white/55">
              Every handoff stays on the same ticket, visible to the people who need it.
            </p>
          </div>
        }
      />

      {/* LIFECYCLE */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Step by step"
            title="One ticket,"
            accent="five clear moments."
            description="No spreadsheet, no forwarded messages, no mystery about who is responsible."
          />

          <div className="relative mt-12 space-y-5">
            <div className="pointer-events-none absolute left-[35px] top-8 hidden h-[calc(100%-64px)] w-[2px] bg-line md:block" />
            {lifecycle.map((item) => (
              <div
                key={item.step}
                className="relative grid gap-5 rounded-[24px] border border-line bg-white p-6 sm:p-8 md:grid-cols-[auto_1fr_300px] md:items-center"
              >
                <div className="relative z-10 flex items-center gap-4 md:block">
                  <span
                    className={`grid h-[70px] w-[70px] place-items-center rounded-2xl ${item.tone}`}
                  >
                    <Icon name={item.icon} size={28} />
                  </span>
                  <span className="font-mono text-[0.7rem] font-bold text-muted md:hidden">
                    STEP {item.step}
                  </span>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[0.68rem] font-bold uppercase tracking-[0.12em] text-ocean">
                      Step {item.step}
                    </span>
                    <StatusPill tone={item.pill}>{item.subtitle}</StatusPill>
                  </div>
                  <h3 className="mt-3 font-display text-[1.45rem] font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-[0.92rem] leading-[1.75] text-muted">
                    {item.description}
                  </p>
                </div>

                <div className="rounded-2xl border border-line bg-paper p-4">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-muted">
                    On the ticket
                  </p>
                  <ul className="mt-3 space-y-2">
                    {item.artifacts.map((artifact) => (
                      <li key={artifact} className="flex items-center gap-2 text-[0.82rem] font-semibold text-ink">
                        <Icon name="check" size={14} className="text-mint" />
                        {artifact}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROLES */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Who does what"
            title="Everyone has a role,"
            accent="nobody is guessing."
            description="The same repair looks different from the street, the coordinator's desk, the repair van, and the manager's office."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {roles.map((item) => (
              <div
                key={item.role}
                className="rounded-[24px] border border-line bg-paper p-7"
              >
                <div className="flex items-center gap-3.5">
                  <span className={`grid h-12 w-12 place-items-center rounded-xl ${item.color}`}>
                    <Icon name={item.icon} size={22} />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.15rem] font-bold text-ink">
                      {item.role}
                    </h3>
                    <p className="text-[0.78rem] text-muted">{item.who}</p>
                  </div>
                </div>
                <dl className="mt-6 space-y-4 border-t border-line pt-5 text-[0.88rem] leading-[1.65]">
                  <div>
                    <dt className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ocean">
                      What they do
                    </dt>
                    <dd className="mt-1 text-muted">{item.does}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ocean">
                      What they see
                    </dt>
                    <dd className="mt-1 text-muted">{item.sees}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-ink px-7 py-6 text-white sm:flex-row sm:items-center">
            <p className="font-display text-[1.1rem] font-bold">
              Want to walk through a live example of the ticket flow?
            </p>
            <ButtonLink href="/#preview" variant="coral" icon="arrowRight">
              Walk the interactive product tour
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Ready when you are"
        title="Give every water point a"
        accent="clear path to repair."
        description="Start with Saylani's network and grow into city water services on the same simple workflow."
      />
    </main>
  );
}
