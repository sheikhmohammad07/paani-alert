import Link from "next/link";
import { Icon } from "@/components/Icons";
import { PageHeader, Panel, StatCard, DataTable, PointStatusBadge } from "@/components/app/AppPrimitives";
import { faultBreakdown, zonesPerformance, tickets } from "@/lib/mock-data";

export default function ManagerInsightsPage() {
  const openFaults = tickets.filter((t) => t.status !== "verified").length;
  const highPriority = tickets.filter((t) => t.priority === "High" && t.status !== "verified").length;
  const overdue = tickets.filter((t) => t.sla === "Overdue").length;
  const verified = tickets.filter((t) => t.status === "verified").length;

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Programme Manager"
        title="Insights & performance"
        description="What breaks most, how long repairs take, and which water points need preventive attention before they fail again."
        actions={
          <>
            <span className="inline-flex h-10 items-center rounded-full border border-line bg-white px-4 font-mono text-[0.72rem] font-semibold text-muted">
              No data yet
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
        <StatCard label="Open faults" value={String(openFaults)} note={`${highPriority} high priority · ${overdue} overdue`} icon="alert" tone="bg-[#fff0ec] text-coral" />
        <StatCard label="Median time to fix" value="—" note="No repairs completed yet" icon="clock" tone="bg-mist text-ocean" />
        <StatCard label="Verified repairs" value={String(verified)} note="No after-photos yet" icon="checkCircle" tone="bg-[#e7f8f1] text-mint" />
        <StatCard label="Points online" value="0%" note="0 of 0 points" icon="droplet" tone="bg-[#fff7e6] text-[#a86a05]" />
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <Panel title="What breaks most" subtitle="Fault reports by category">
          {faultBreakdown.length === 0 ? (
            <div className="rounded-xl border border-dashed border-line bg-paper px-5 py-10 text-center">
              <p className="text-[0.9rem] font-bold text-ink">No fault data yet</p>
              <p className="mt-1 text-[0.8rem] text-muted">Fault categories will appear here after the first reports come in.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {faultBreakdown.map((f) => (
                <div key={f.label}>
                  <div className="flex items-center justify-between text-[0.84rem]">
                    <span className="font-bold text-ink">{f.label}</span>
                    <span className="font-mono text-muted">{f.count} · {f.pct}%</span>
                  </div>
                  <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-cream">
                    <div className={`h-full rounded-full ${f.color}`} style={{ width: `${f.pct * 2.4}%` }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </Panel>

        <Panel title="Median repair time" subtitle="Hours from report to verified fix, by week">
          <div className="rounded-xl border border-dashed border-line bg-paper px-5 py-10 text-center">
            <p className="text-[0.9rem] font-bold text-ink">No repair-time data yet</p>
            <p className="mt-1 text-[0.8rem] text-muted">Repair trends will show up once tickets are reported and resolved.</p>
          </div>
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
        {zonesPerformance.length === 0 ? (
          <div className="px-5 py-10 text-center">
            <p className="text-[0.9rem] font-bold text-ink">No zones yet</p>
            <p className="mt-1 text-[0.8rem] text-muted">Add water points and zones to see performance here.</p>
          </div>
        ) : (
          <DataTable
            headers={["Zone", "Water points", "Open tickets", "Median fix", "Online"]}
            rows={zonesPerformance.map((z) => [
              <span key="z" className="font-bold">{z.zone}</span>,
              <span key="p" className="font-mono">{z.points}</span>,
              <span key="o" className="font-mono">{z.open}</span>,
              <span key="m" className={`font-mono font-bold ${parseFloat(z.median) > 6 ? "text-coral" : "text-ink"}`}>{z.median}</span>,
              <span key="on" className="font-mono">{z.online}</span>,
            ])}
          />
        )}
      </Panel>

      <Panel title="Repeat-fault watchlist" subtitle="Points with 3+ repairs — candidates for preventive work">
        {tickets.length === 0 ? (
          <div className="rounded-xl border border-dashed border-line bg-paper px-5 py-10 text-center">
            <p className="text-[0.9rem] font-bold text-ink">No repeat faults yet</p>
            <p className="mt-1 text-[0.8rem] text-muted">Points that need repeated repairs will be flagged here.</p>
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {tickets.filter((t) => t.gemini).slice(0, 4).map((t, i) => (
              <div key={t.id} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-paper p-4">
                <div>
                  <p className="text-[0.86rem] font-bold text-ink">{t.pointId} · {t.zone}</p>
                  <p className="mt-0.5 text-[0.76rem] text-muted">{t.category} · Suggested: {t.gemini}</p>
                </div>
                <PointStatusBadge status={i === 0 ? "In repair" : i === 1 ? "Fault" : "Flowing"} />
              </div>
            ))}
          </div>
        )}
      </Panel>
    </div>
  );
}
