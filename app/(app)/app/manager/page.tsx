import Link from "next/link";
import { Icon } from "@/components/Icons";
import { PageHeader, Panel, StatCard, DataTable, PointStatusBadge } from "@/components/app/AppPrimitives";
import { faultBreakdown, zonesPerformance, tickets } from "@/lib/mock-data";

export default function ManagerInsightsPage() {
  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Programme Manager · Saylani"
        title="Insights & performance"
        description="What breaks most, how long repairs take, and which water points need preventive attention before they fail again."
        actions={
          <>
            <span className="inline-flex h-10 items-center rounded-full border border-line bg-white px-4 font-mono text-[0.72rem] font-semibold text-muted">
              Last 30 days · All 6 zones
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
        <StatCard label="Open faults" value="5" note="2 high priority · 1 overdue" icon="alert" tone="bg-[#fff0ec] text-coral" />
        <StatCard label="Median time to fix" value="6.4h" note="↓ 2.1h vs last month" icon="clock" tone="bg-mist text-ocean" />
        <StatCard label="Verified repairs" value="34" note="94% with after-photo" icon="checkCircle" tone="bg-[#e7f8f1] text-mint" />
        <StatCard label="Points online" value="96%" note="138 of 144 points" icon="droplet" tone="bg-[#fff7e6] text-[#a86a05]" />
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <Panel title="What breaks most" subtitle="38 fault reports in the last 30 days">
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
          <div className="mt-6 rounded-xl bg-[#fff9ee] px-4 py-3 text-[0.82rem] leading-[1.6] text-[#8a5b08]">
            <strong className="font-bold">Takeaway:</strong> Valve and tap leaks account for
            over a third of reports — a strong case for preventive valve replacement.
          </div>
        </Panel>

        <Panel title="Median repair time" subtitle="Hours from report to verified fix, by week">
          <svg viewBox="0 0 520 210" className="h-[210px] w-full" aria-hidden="true">
            <g stroke="#e3e8e5" strokeWidth="1">
              <path d="M38 30h470M38 75h470M38 120h470M38 165h470" />
            </g>
            <g fill="#7d949c" fontSize="10" fontFamily="monospace">
              <text x="2" y="34">12h</text>
              <text x="2" y="79">8h</text>
              <text x="2" y="124">4h</text>
              <text x="2" y="169">0h</text>
            </g>
            <path
              d="M68 55 L142 72 L216 48 L290 96 L364 112 L438 122 L498 128 L498 165 L68 165 Z"
              fill="#e8f4f7"
            />
            <path
              d="M68 55 L142 72 L216 48 L290 96 L364 112 L438 122 L498 128"
              fill="none"
              stroke="#0b9fe0"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {[
              [68, 55], [142, 72], [216, 48], [290, 96], [364, 112], [438, 122], [498, 128],
            ].map(([cx, cy]) => (
              <circle key={cx} cx={cx} cy={cy} r="4.5" fill="#fff" stroke="#0b9fe0" strokeWidth="2.5" />
            ))}
            <g fill="#7d949c" fontSize="10" fontFamily="monospace" textAnchor="middle">
              <text x="68" y="188">W1</text><text x="142" y="188">W2</text><text x="216" y="188">W3</text>
              <text x="290" y="188">W4</text><text x="364" y="188">W5</text><text x="438" y="188">W6</text>
              <text x="498" y="188">W7</text>
            </g>
          </svg>
          <p className="mt-2 border-t border-line pt-3 text-[0.8rem] text-muted">
            Faster coordinator assignment is reducing the time a water point stays down.
          </p>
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
      </Panel>

      <Panel title="Repeat-fault watchlist" subtitle="Points with 3+ repairs — candidates for preventive work">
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
      </Panel>
    </div>
  );
}
