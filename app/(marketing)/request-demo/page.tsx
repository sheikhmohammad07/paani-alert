import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { DemoForm } from "@/components/DemoForm";
import { Icon } from "@/components/Icons";
import { Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Request a demo",
  description:
    "Explore Paani Alert for Saylani water points or city water services, and book a walkthrough of the reporting-to-repair workflow.",
};

const expectations = [
  {
    icon: "qr" as const,
    title: "Report a fault",
    text: "Scan a QR code or pick a water point on the map, add a photo, and see the ticket that gets created.",
  },
  {
    icon: "route" as const,
    title: "Follow a repair",
    text: "Walk through assignment, technician updates, and after-photo verification on one timeline.",
  },
  {
    icon: "chart" as const,
    title: "See manager insights",
    text: "Look at what breaks most, how long repairs take, and where repeat faults need attention.",
  },
];

export default function RequestDemoPage() {
  return (
    <main>
      <PageHero
        eyebrow="Request a demo"
        title="See Paani Alert for"
        accent="your water network."
        description="Whether you run a focused network of Saylani water points or city-wide water services, a walkthrough shows the whole journey from first fault report to verified repair."
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <Eyebrow icon="play">What you&apos;ll see</Eyebrow>
            <h2 className="mt-6 font-display text-[clamp(1.9rem,3.6vw,2.7rem)] font-bold leading-[1.12] text-ink">
              A practical tour of{" "}
              <span className="serif-accent text-ocean">the real workflow.</span>
            </h2>

            <p className="mt-4 text-[0.96rem] leading-[1.8] text-muted">
              No slides about abstract infrastructure — just the three moments that decide
              how long a water point stays broken.
            </p>

            <div className="mt-8 space-y-4">
              {expectations.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-mist text-ocean">
                    <Icon name={item.icon} size={19} />
                  </span>
                  <div>
                    <h3 className="font-display text-[1rem] font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[0.86rem] leading-[1.65] text-muted">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9 rounded-2xl border border-line bg-white p-5">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ocean">
                What happens to your details
              </p>
              <p className="mt-2 text-[0.84rem] leading-[1.7] text-muted">
                The form saves your request straight to the Paani Alert workspace, where the
                team picks it up to arrange the walkthrough. Nothing is shared with third
                parties.
              </p>
            </div>
          </div>

          <DemoForm />
        </div>
      </section>
    </main>
  );
}
