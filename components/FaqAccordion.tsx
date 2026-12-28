"use client";

import { useState } from "react";
import { Icon } from "@/components/Icons";

const faqs = [
  {
    q: "How does someone report a fault without installing an app?",
    a: "They scan the QR code plate on the water point with any phone camera. It opens a lightweight mobile form where they pick the problem, attach a photo, and submit — no account or app download needed.",
  },
  {
    q: "What if a water point doesn't have a QR plate yet?",
    a: "They can find the point on the map, drop a pin, and report from there. Coordinators can then print and mount QR plates for the highest-traffic points so future reports take seconds.",
  },
  {
    q: "What happens after a fault is reported?",
    a: "A ticket is created with the point ID, location, photo, and fault category. It goes to the zone coordinator, who assigns a technician. Everyone follows the same ticket from reported to assigned, on-site, fixed, and verified.",
  },
  {
    q: "How does Gemini fit into the workflow?",
    a: "Gemini reads the attached photo and suggests the likely fault and parts needed — for example, a damaged valve assembly versus a main-line burst. It is a suggestion for the coordinator to confirm, never an automatic decision.",
  },
  {
    q: "How do managers see what breaks most and how long repairs take?",
    a: "The manager view rolls tickets up by fault type, zone, and water point. It shows the most common failures, median time to repair, overdue tickets, and repeat-fault sites so teams can fix root causes, not just symptoms.",
  },
  {
    q: "Can the same system work beyond Saylani water points?",
    a: "Yes. The workflow starts with Saylani's water points and scales to city water services with multiple zones, maintenance teams, service-level targets, and public-facing status views.",
  },
  {
    q: "What about areas with weak mobile signal?",
    a: "The field flow is designed for low-connectivity conditions: capture the photo and report details on the device, then send when the connection returns — so a weak signal never stops a report from being filed.",
  },
];

export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line overflow-hidden rounded-[24px] border border-line bg-white">
      {faqs.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-paper sm:px-7"
            >
              <span className="font-display text-[0.98rem] font-bold text-ink sm:text-[1.05rem]">
                {item.q}
              </span>
              <span
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all ${
                  isOpen
                    ? "rotate-180 border-azure bg-azure text-white"
                    : "border-line bg-paper text-ocean"
                }`}
              >
                <Icon name="chevronDown" size={16} />
              </span>
            </button>
            {isOpen ? (
              <div className="px-5 pb-6 pr-12 text-[0.92rem] leading-[1.75] text-muted sm:px-7 sm:pr-20">
                {item.a}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
