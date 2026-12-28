import Link from "next/link";
import { Suspense } from "react";
import { Icon } from "@/components/Icons";
import { PageHeader, Panel, StatCard, DataTable, PointStatusBadge } from "@/components/app/AppPrimitives";
import { ScreenSkeleton } from "@/components/app/Loading";
import { requireRole, ROUTE_ROLES } from "@/lib/db/guards";
import {
  getFaultBreakdown,
  getRepairTrend,
  getStats,
  getZonePerformance,
  listRepeatFaultPoints,
} from "@/lib/db/queries";
import { formatDuration } from "@/lib/format";

export default function ManagerInsightsPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <ManagerInsights />
    </Suspense>
  );
}

async function ManagerInsights() {
  await requireRole(...ROUTE_ROLES.manager);
  const [stats, breakdown, zones, trend, repeats] = await Promise.all([
    getStats(),
    getFaultBreakdown(),
    getZonePerformance(),
    getRepairTrend(),
    listRepeatFaultPoints(),
  ]);

  const onlinePct =
    stats.totalPoints === 0 ? 0 : Math.round((stats.pointsOnline / stats.totalPoints) * 100);
  const maxTrend = Math.max(1, ...trend.map((w) => w.hours));

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Programme Manager"
        title="Insights & performance"
        description="What breaks most, how long repairs take, and which water points need preventive attention before they fail again."
        actions={
          <>
            <span className="inline-flex h-10 items-center rounded-full border border-line bg-white px-4 font-mono text-[0.72rem] font-semibold text-muted">
              {stats.totalTickets} ticket{stats.totalTickets === 1 ? "" : "s"} on record
            </span>
            <Link
              href="/app/coordinator"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-[0.85rem] font-bold text-white hover:bg-ocean"
            >
              Open triage queue <Icon name="arrowRight" size={15} />
            </Link>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Open faults"
          value={String(stats.openTickets)}
          note={`${stats.highPriorityOpen} high priority · ${stats.overdue} overdue`}
          icon="alert"
          tone="bg-[#fff0ec] text-coral"
        />
        <StatCard
          label="Median time to fix"
          value={formatDuration(stats.medianFixHours)}
          note={stats.verified === 0 ? "No repairs completed yet" : `${stats.verified} verified repairs`}
          icon="clock"
          tone="bg-mist text-ocean"
        />
        <StatCard
          label="Verified repairs"
          value={String(stats.verified)}
          note={`${stats.geminiReads} photo suggestions made`}
          icon="checkCircle"
          tone="bg-[#e7f8f1] text-mint"
        />
        <StatCard
          label="Points online"
          value={`${onlinePct}%`}
          note={`${stats.pointsOnline} of ${stats.totalPoints} points flowing`}
          icon="droplet"
          tone="bg-[#fff7e6] text-[#a86a05]"
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <Panel title="What breaks most" subtitle="Fault reports by category">
          {breakdown.length === 0 ? (
            <div className="rounded-xl border border-dashed border-line bg-paper px-5 py-10 text-center">
              <p className="text-[0.9rem] font-bold text-ink">No fault data yet</p>
              <p className="mt-1 text-[0.8rem] text-muted">Fault categories will appear here after the first reports come in.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {breakdown.map((f) => (
                <div key={f.label}>
                  <div className="flex items-center justify-between text-[0.84rem]">
                    <span className="font-bold text-ink">{f.label}</span>
                    <span className="font-mono text-muted">{f.count} · {f.pct}%</span>
                  </div>
                  <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-cream">
                    <div className={`h-full rounded-full ${f.color}`} style={{ width: `${Math.max(f.pct, 2)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </Panel>

        <Panel title="Median repair time" subtitle="Hours from report to verified fix, by week">
          {trend.length === 0 ? (
            <div className="rounded-xl border border-dashed border-line bg-paper px-5 py-10 text-center">
              <p className="text-[0.9rem] font-bold text-ink">No repair-time data yet</p>
              <p className="mt-1 text-[0.8rem] text-muted">Repair trends will show up once tickets are verified.</p>
            </div>
          ) : (
            <div className="flex h-52 items-end gap-3">
              {trend.map((w) => (
                <div key={w.week} className="flex min-w-0 flex-1 flex-col items-center gap-2">
                  <span className="font-mono text-[0.62rem] font-bold text-ink">{w.hours.toFixed(1)}h</span>
                  <div
                    className="w-full rounded-t-lg bg-azure"
                    style={{ height: `${Math.max(6, (w.hours / maxTrend) * 100)}%` }}
                    title={`${w.week}: ${w.hours.toFixed(1)} hours`}
                  />
                  <span className="w-full truncate text-center font-mono text-[0.58rem] text-muted">{w.week}</span>
                </div>
              ))}
            </div>
          )}
        </Panel>
      </div>

      <Panel
        title="Zone performance"
        subtitle="Where repairs are slow and points stay offline"
        padded={false}
        action={
          <Link href="/app/water-points" className="text-[0.8rem] font-bold text-ocean">
            View point registry →
          </Link>
        }
      >
        {zones.length === 0 ? (
          <div className="px-5 py-10 text-center">
            <p className="text-[0.9rem] font-bold text-ink">No zones yet</p>
            <p className="mt-1 text-[0.8rem] text-muted">Add water points and zones to see performance here.</p>
          </div>
        ) : (
          <DataTable
            headers={["Zone", "Water points", "Open tickets", "Median fix", "Online"]}
            rows={zones.map((z) => [
              <span key="z" className="font-bold">{z.zone}</span>,
              <span key="p" className="font-mono">{z.points}</span>,
              <span key="o" className="font-mono">{z.open}</span>,
              <span
                key="m"
                className={`font-mono font-bold ${parseFloat(z.median) > 6 ? "text-coral" : "text-ink"}`}
              >
                {z.median}
              </span>,
              <span key="on" className="font-mono">{z.online}</span>,
            ])}
          />
        )}
      </Panel>

      <Panel title="Repeat-fault watchlist" subtitle="Points with 3+ repairs — candidates for preventive work">
        {repeats.length === 0 ? (
          <div className="rounded-xl border border-dashed border-line bg-paper px-5 py-10 text-center">
            <p className="text-[0.9rem] font-bold text-ink">No repeat faults yet</p>
            <p className="mt-1 text-[0.8rem] text-muted">Points that need repeated repairs will be flagged here.</p>
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {repeats.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-paper p-4">
                <div className="min-w-0">
                  <p className="text-[0.86rem] font-bold text-ink">{p.id} · {p.zone}</p>
                  <p className="mt-0.5 truncate text-[0.76rem] text-muted">
                    {p.category}
                    {p.suggestion ? ` · Suggested: ${p.suggestion}` : ""}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <PointStatusBadge status={p.status} />
                  <span className="font-mono text-[0.62rem] font-bold text-coral">{p.repairs} repairs</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </Panel>
    </div>
  );
}
