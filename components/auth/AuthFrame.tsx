import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Icon } from "@/components/Icons";

export function AuthFrame({
  children,
  sideEyebrow = "Paani Alert workspace",
  sideTitle = "Every water point,",
  sideAccent = "accounted for.",
  sideText = "From a QR scan on the street to a verified repair in the field — one shared record for everyone who keeps the water flowing.",
}: {
  children: ReactNode;
  sideEyebrow?: string;
  sideTitle?: string;
  sideAccent?: string;
  sideText?: string;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[0.95fr_1.05fr]">
      {/* Brand panel */}
      <div className="marine-grid relative hidden flex-col justify-between overflow-hidden bg-deep p-10 text-white lg:flex xl:p-14">
        <div className="pointer-events-none absolute -right-28 top-1/4 h-96 w-96 rounded-full border border-sky/12" />
        <div className="pointer-events-none absolute -right-44 top-1/4 h-[540px] w-[540px] rounded-full border border-sky/8" />

        <div className="relative">
          <Logo light href="/" />
        </div>

        <div className="relative max-w-lg">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.13em] text-sky">
            <Icon name="droplet" size={14} />
            {sideEyebrow}
          </span>
          <h2 className="mt-7 font-display text-[clamp(2.4rem,4vw,3.6rem)] font-bold leading-[1.06]">
            {sideTitle}{" "}
            <span className="serif-accent text-sky">{sideAccent}</span>
          </h2>
          <p className="mt-5 text-[1rem] leading-[1.75] text-white/70">{sideText}</p>

          <div className="mt-9 space-y-3">
            {[
              { icon: "qr" as const, text: "QR or map fault reports with photos" },
              { icon: "route" as const, text: "Assigned repairs tracked to verification" },
              { icon: "chart" as const, text: "Manager insights on faults and repair time" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3 text-[0.88rem] text-white/80">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/10 text-sky">
                  <Icon name={item.icon} size={16} />
                </span>
                {item.text}
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex items-center justify-between border-t border-white/12 pt-6 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-white/45">
          <span>Saylani first · City ready</span>
          <span>Reports · Repairs · Insights</span>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex flex-col bg-paper px-5 py-7 sm:px-10 lg:px-14 xl:px-20">
        <div className="flex items-center justify-between">
          <div className="lg:hidden">
            <Logo />
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted transition-colors hover:text-ink"
          >
            <Icon name="arrowRight" size={13} className="rotate-180" />
            Back to website
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          {children}
        </div>

        <p className="text-center font-mono text-[0.64rem] uppercase tracking-[0.08em] text-muted/60">
          Paani Alert · Secured by Neon Auth
        </p>
      </div>
    </div>
  );
}
