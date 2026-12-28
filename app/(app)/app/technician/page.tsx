import Link from "next/link";
import { Suspense } from "react";
import { Icon } from "@/components/Icons";
import { PageHeader, Panel, StatCard, FaultPhoto, PointStatusBadge } from "@/components/app/AppPrimitives";
import { ScreenSkeleton } from "@/components/app/Loading";
import { getTechnicianStats, listTechnicianJobs } from "@/lib/db/queries";
import { requireRole, ROUTE_ROLES } from "@/lib/db/guards";
import { getSessionProfile } from "@/lib/db/session";
import { formatDuration } from "@/lib/format";
import { statusMeta } from "@/lib/mock-data";

export default function TechnicianJobsPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <TechnicianJobs />
    </Suspense>
  );
}

async function TechnicianJobs() {
  await requireRole(...ROUTE_ROLES.technician);
  const session = await getSessionProfile();
  const userId = session?.user.id ?? "";

  const [jobs, stats] = await Promise.all([
    listTechnicianJobs(userId),
    getTechnicianStats(userId),
  ]);

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Field Technician"
        title="My repair jobs"
        description="Assigned water point repairs in the order you should visit them. Photos and notes stay in the ticket timeline."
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
        <StatCard
          label="Open assignments"
          value={String(jobs.length)}
          note={stats.assignedToday > 0 ? `${stats.assignedToday} added today` : "Nothing new today"}
          icon="clipboard"
          tone="bg-mist text-ocean"
        />
        <StatCard
          label="Verified this week"
          value={String(stats.verifiedThisWeek)}
          note={stats.verifiedThisWeek === 0 ? "No verified repairs yet" : "Flow confirmed and closed"}
          icon="checkCircle"
          tone="bg-[#e7f8f1] text-mint"
        />
        <StatCard
          label="Avg repair time"
          value={formatDuration(stats.avgRepairHours)}
          note={stats.avgRepairHours === null ? "No repair data yet" : "Report to verified fix"}
          icon="clock"
          tone="bg-[#fff7e6] text-[#a86a05]"
        />
        <StatCard
          label="Overdue jobs"
          value={String(stats.overdue)}
          note={`${stats.zonesCovered} zone${stats.zonesCovered === 1 ? "" : "s"} covered`}
          icon="wrench"
          tone="bg-[#fff0ec] text-coral"
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[1.15rem] font-bold text-ink">Job queue</h2>
            <span className="font-mono text-[0.68rem] text-muted">{jobs.length} jobs</span>
          </div>

          {jobs.length === 0 ? (
            <div className="rounded-[20px] border border-dashed border-line bg-white px-6 py-14 text-center">
              <p className="font-display text-[1.1rem] font-bold text-ink">No jobs assigned</p>
              <p className="mt-2 text-[0.86rem] text-muted">
                When a coordinator assigns a repair to you, it will show up here.
              </p>
            </div>
          ) : (
            jobs.map((t) => {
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
                      {t.sla === "Overdue" ? (
                        <span className="rounded-full bg-coral px-2 py-0.5 text-[0.64rem] font-bold text-white">Overdue</span>
                      ) : null}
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
            {jobs.length === 0 ? (
              <div className="rounded-xl border border-dashed border-line bg-paper px-4 py-8 text-center">
                <p className="text-[0.86rem] font-bold text-ink">No route yet</p>
                <p className="mt-1 text-[0.78rem] text-muted">Assigned jobs will build your route for the day.</p>
              </div>
            ) : (
              <ol className="space-y-3">
                {jobs.map((t, i) => (
                  <li key={t.id} className="flex items-start gap-3 rounded-xl border border-line bg-paper p-3.5">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ocean font-mono text-[0.68rem] font-bold text-white">
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[0.84rem] font-bold text-ink">{t.pointName}</p>
                      <p className="font-mono text-[0.64rem] text-muted">{t.zone} · {t.pointId}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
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
