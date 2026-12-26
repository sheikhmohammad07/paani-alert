import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Icon, type IconName } from "@/components/Icons";
import { ButtonLink, Eyebrow, SectionHeading, StatusPill } from "@/components/ui";

export const metadata: Metadata = {
  title: "For Saylani water points",
  description:
    "How Paani Alert works first for Saylani water points: QR plates, photo reports, coordinator assignment, and verified repairs.",
};

const rollout: {
  phase: string;
  title: string;
  text: string;
  icon: IconName;
  tone: string;
}[] = [
  {
    phase: "Phase 1",
    title: "Tag the water points",
    text: "Mount a QR plate on each point with a clear ID and zone. Open the zone map so reports can also come in by pin while plates are being installed.",
    icon: "qr",
    tone: "bg-[#fff0ec] text-coral",
  },
  {
    phase: "Phase 2",
    title: "Open the coordinator queue",
    text: "Give zone coordinators one place to see new photo reports, confirm the likely fault, and assign the nearest available technician.",
    icon: "clipboard",
    tone: "bg-mist text-ocean",
  },
  {
    phase: "Phase 3",
    title: "Close every loop with proof",
    text: "Require an after-photo and flow check before a ticket closes. Repair time and fault type become reliable data from day one.",
    icon: "checkCircle",
    tone: "bg-[#e7f8f1] text-mint",
  },
];

const dayInTheField = [
  {
    time: "08:40",
    title: "A resident spots a leak",
    text: "They scan WP-1042 on the plate, choose 'Leaking pipe', and take one photo. It takes less than a minute.",
    icon: "camera" as IconName,
  },
  {
    time: "08:41",
    title: "Gemini prepares a hint",
    text: "The photo is read and a likely damaged valve assembly is suggested for the coordinator to confirm.",
    icon: "sparkles" as IconName,
  },
  {
    time: "08:55",
    title: "Coordinator assigns the job",
    text: "Rafiq Ahmed is assigned with the photo, location, and suggested parts already attached to the ticket.",
    icon: "users" as IconName,
  },
  {
    time: "11:20",
    title: "Repair verified and closed",
    text: "An after-photo confirms water is flowing. The reporter sees the closure and the time to fix is recorded.",
    icon: "checkCircle" as IconName,
  },
];

export default function ForSaylaniPage() {
  return (
    <main>
      <PageHero
        eyebrow="Used first by Saylani water points"
        title="A simpler way to care for"
        accent="every water point."
        description="Saylani's water points serve busy neighbourhoods every day. Paani Alert gives residents, coordinators, and field teams one shared picture of what is broken and what is being fixed."
        aside={
          <div className="rounded-2xl border border-white/15 bg-white/6 p-5">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-sky">
              Starting point
            </p>
            <p className="mt-3 font-display text-[1.5rem] font-bold leading-[1.2]">
              One QR plate. One photo. One tracked repair.
            </p>
            <p className="mt-3 text-[0.8rem] leading-[1.6] text-white/60">
              Designed to work with the teams and water points already in the field,
              then expand point by point.
            </p>
          </div>
        }
      />

      {/* FIELD DAY STORY */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <Eyebrow icon="cloudRain">A day in the field</Eyebrow>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.1]">
              What changes when a fault has{" "}
              <span className="serif-accent text-ocean">an owner.</span>
            </h2>
            <p className="mt-5 text-[1rem] leading-[1.8] text-muted">
              The difference isn&apos;t a bigger team — it&apos;s that the report, the photo,
              the assignment, and the proof of repair all stay together instead of getting
              lost between phone calls.
            </p>
            <div className="mt-8 rounded-2xl border border-line bg-white p-5">
              <StatusPill tone="done">Illustrative scenario</StatusPill>
              <p className="mt-3 text-[0.88rem] leading-[1.7] text-muted">
                Names, point IDs, and timings on this page are demo examples showing how
                the Saylani workflow would feel in practice.
              </p>
            </div>
            <div className="mt-7">
              <ButtonLink href="/how-it-works" variant="primary" icon="arrowRight">
                Walk through every step
              </ButtonLink>
            </div>
          </div>

          <div className="space-y-3">
            {dayInTheField.map((item, i) => (
              <div
                key={item.time}
                className="relative flex gap-4 rounded-[22px] border border-line bg-white p-5 sm:p-6"
              >
                <div className="flex flex-col items-center">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mist text-ocean">
                    <Icon name={item.icon} size={20} />
                  </span>
                  {i !== dayInTheField.length - 1 ? (
                    <span className="mt-2 w-[2px] flex-1 bg-line" />
                  ) : null}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-[1.05rem] font-bold text-ink">
                      {item.title}
                    </h3>
                    <span className="font-mono text-[0.68rem] font-semibold text-ocean">
                      {item.time}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[0.88rem] leading-[1.7] text-muted">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROLLOUT */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Practical rollout"
            title="Start small, cover"
            accent="every point."
            description="No big-bang migration. Add water points in phases and let the habit of reporting grow with the network."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {rollout.map((item) => (
              <div key={item.phase} className="rounded-[24px] border border-line bg-paper p-7">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl ${item.tone}`}>
                  <Icon name={item.icon} size={22} />
                </span>
                <p className="mt-6 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ocean">
                  {item.phase}
                </p>
                <h3 className="mt-2 font-display text-[1.25rem] font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-[1.75] text-muted">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[24px] bg-[#fff9ee] px-7 py-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.1em] text-[#a86a05]">
                Bonus for field teams
              </p>
              <p className="mt-1 font-display text-[1.1rem] font-bold text-ink">
                Gemini suggests the likely fault before a crew rolls out.
              </p>
            </div>
            <ButtonLink href="/features" variant="outline" icon="arrowRight">
              See the AI assist
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Saylani first"
        title="Let's put a QR plate on"
        accent="every water point."
        description="Book a walkthrough of the reporter, coordinator, and manager views tailored to Saylani's water network."
      />
    </main>
  );
}
