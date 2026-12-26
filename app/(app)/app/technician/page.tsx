import Link from "next/link";
import { Icon } from "@/components/Icons";
import { PageHeader, Panel, StatCard, FaultPhoto, PointStatusBadge } from "@/components/app/AppPrimitives";
import { statusMeta, tickets } from "@/lib/mock-data";

const myJobs = tickets.filter((t) => t.assignee === "Rafiq Ahmed" || t.status === "in-repair" || t.status === "on-site");

export default function TechnicianJobsPage() {
  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Field Technician · Rafiq Ahmed"
        title="My repair jobs"
        description="Today's assigned water point repairs, in the order you should visit them. Photos and notes stay in the ticket timeline."
        actions={
          <Link
            href="/app/technician/active"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-coral px-5 text-[0.85rem] font-bold text-white hover:bg-[#e25438]"
          >
            Open active job <Icon name="arrowRight" size={15} />
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Assigned today" value="3" note="1 in repair · 1 queued" icon="clipboard" tone="bg-mist text-ocean" />
        <StatCard label="Verified this week" value="11" note="All with after-photos" icon="checkCircle" tone="bg-[#e7f8f1] text-mint" />
        <StatCard label="Avg repair time" value="3.8h" note="Fastest in Gulshan zone" icon="clock" tone="bg-[#fff7e6] text-[#a86a05]" />
        <StatCard label="Parts in van" value="18" note="Valves, seals, spindles" icon="wrench" tone="bg-[#fff0ec] text-coral" />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[1.15rem] font-bold text-ink">Job queue</h2>
            <span className="font-mono text-[0.68rem] text-muted">Illustrative demo jobs</span>
          </div>

          {myJobs.map((t) => {
            const active = t.status === "in-repair";
            return (
              <article
                key={t.id}
                className={`grid gap-4 rounded-[20px] border bg-white p-5 sm:grid-cols-[108px_1fr] ${
                  active ? "border-azure/60 shadow-[0_16px_36px_-28px_rgba(11,159,224,0.7)]" : "border-line"
                }`}
              >
                <Link
                  href={active ? "/app/technician/active" : `/app/tickets/${t.id}`}
                  className="h-[84px] overflow-hidden rounded-xl border border-line"
                >
                  <FaultPhoto variant={t.status === "verified" ? "fixed" : "leak"} />
                </Link>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[0.72rem] font-bold text-ocean">{t.id}</span>
                    <PointStatusBadge status={statusMeta[t.status].label} />
                    {t.priority === "High" ? (
                      <span className="rounded-full bg-[#fff0ec] px-2 py-0.5 text-[0.64rem] font-bold text-[#c8472e]">High</span>
                    ) : null}
                  </div>
                  <h3 className="mt-2 font-display text-[1.02rem] font-bold text-ink">
                    {t.pointId} · {t.category}
                  </h3>
                  <p className="mt-0.5 text-[0.82rem] text-muted">{t.pointName}</p>
                  <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.65rem] text-muted">
                    <span className="inline-flex items-center gap-1 text-ocean">
                      <Icon name="sparkles" size={12} /> {t.gemini} ({t.confidence}%)
                    </span>
                    <span>Parts: {t.parts}</span>
                    <span>{t.sla}</span>
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    <Link
                      href={active ? "/app/technician/active" : `/app/tickets/${t.id}`}
                      className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-4 text-[0.78rem] font-bold text-white hover:bg-ocean"
                    >
                      {active ? "Continue repair" : "View job"} <Icon name="arrowRight" size={14} />
                    </Link>
                    <button
                      type="button"
                      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-paper px-4 text-[0.78rem] font-bold text-ink hover:bg-mist"
                    >
                      <Icon name="phone" size={14} /> Call reporter
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="space-y-5">
          <Panel title="Today's route" subtitle="Gulshan-e-Iqbal & nearby zones">
            <ol className="space-y-4 border-l border-line pl-5">
              {[
                { stop: "Stop 1", place: "WP-1042 · Block 7", status: "On site", done: true },
                { stop: "Stop 2", place: "WP-1009 · Block 5", status: "Next", done: false },
                { stop: "Stop 3", place: "WP-1050 · Korangi", status: "Queued", done: false },
              ].map((s) => (
                <li key={s.stop} className="relative">
                  <span
                    className={`absolute -left-[27px] grid h-[22px] w-[22px] place-items-center rounded-full ${
                      s.done ? "bg-mint text-white" : "border border-line bg-white text-ocean"
                    }`}
                  >
                    <Icon name={s.done ? "check" : "mapPin"} size={12} strokeWidth={2.5} />
                  </span>
                  <p className="font-mono text-[0.64rem] uppercase tracking-[0.08em] text-ocean">{s.stop}</p>
                  <p className="text-[0.86rem] font-bold text-ink">{s.place}</p>
                  <p className="text-[0.74rem] text-muted">{s.status}</p>
                </li>
              ))}
            </ol>
          </Panel>

          <Panel title="Field checklist" subtitle="Before you leave a water point">
            <ul className="space-y-3 text-[0.82rem] text-ink">
              {[
                "Scan the point QR code on arrival",
                "Capture before-photo of the fault",
                "Confirm the Gemini fault suggestion",
                "Attach after-photo showing water flow",
                "Ask reporter to confirm before closing",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Icon name="checkCircle" size={16} className="mt-0.5 shrink-0 text-mint" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </div>
  );
}
