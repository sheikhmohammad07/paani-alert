import Link from "next/link";
import { Icon } from "@/components/Icons";
import { PageHeader, Panel, StatCard, FaultPhoto, PointStatusBadge } from "@/components/app/AppPrimitives";
import { statusMeta, tickets } from "@/lib/mock-data";

export default function TechnicianJobsPage() {
  const myJobs = tickets.filter((t) => t.status !== "verified");

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Field Technician"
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
        <StatCard label="Assigned today" value={String(myJobs.length)} note="No jobs assigned yet" icon="clipboard" tone="bg-mist text-ocean" />
        <StatCard label="Verified this week" value="0" note="No verified repairs yet" icon="checkCircle" tone="bg-[#e7f8f1] text-mint" />
        <StatCard label="Avg repair time" value="—" note="No repair data yet" icon="clock" tone="bg-[#fff7e6] text-[#a86a05]" />
        <StatCard label="Parts in van" value="0" note="No parts tracked yet" icon="wrench" tone="bg-[#fff0ec] text-coral" />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[1.15rem] font-bold text-ink">Job queue</h2>
            <span className="font-mono text-[0.68rem] text-muted">{myJobs.length} jobs</span>
          </div>

          {myJobs.length === 0 ? (
            <div className="rounded-[20px] border border-dashed border-line bg-white px-6 py-14 text-center">
              <p className="font-display text-[1.1rem] font-bold text-ink">No jobs assigned</p>
              <p className="mt-2 text-[0.86rem] text-muted">When a coordinator assigns a repair, it will show up here.</p>
            </div>
          ) : (
            myJobs.map((t) => {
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
                    </div>
                    <h3 className="mt-2 font-display text-[1.02rem] font-bold text-ink">
                      {t.pointId} · {t.category}
                    </h3>
                    <p className="mt-0.5 text-[0.82rem] text-muted">{t.pointName}</p>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      <Link
                        href={active ? "/app/technician/active" : `/app/tickets/${t.id}`}
                        className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-4 text-[0.78rem] font-bold text-white hover:bg-ocean"
                      >
                        {active ? "Continue repair" : "View job"} <Icon name="arrowRight" size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>

        <div className="space-y-5">
          <Panel title="Today's route" subtitle="Your assigned stops">
            <div className="rounded-xl border border-dashed border-line bg-paper px-4 py-8 text-center">
              <p className="text-[0.86rem] font-bold text-ink">No route yet</p>
              <p className="mt-1 text-[0.78rem] text-muted">Assigned jobs will build your route for the day.</p>
            </div>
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
