import Link from "next/link";
import { Icon } from "@/components/Icons";
import { PageHeader, Panel, StatCard, PointStatusBadge } from "@/components/app/AppPrimitives";
import { organisations, tickets } from "@/lib/mock-data";

export default function SuperAdminOverviewPage() {
  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Super Admin · Platform"
        title="Platform overview"
        description="A single view of every organisation, water point network, and platform service running on Paani Alert."
        actions={
          <>
            <Link
              href="/app/super-admin/organisations"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-[0.85rem] font-bold text-white hover:bg-ocean"
            >
              Manage organisations <Icon name="arrowRight" size={15} />
            </Link>
            <Link
              href="/app/super-admin/settings"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white px-5 text-[0.85rem] font-bold text-ink hover:bg-mist"
            >
              Platform settings
            </Link>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Organisations" value="4" note="2 active · 1 onboarding · 1 pilot" icon="building" tone="bg-mist text-ocean" />
        <StatCard label="Water points tracked" value="4,434" note="Across 41 zones" icon="droplet" tone="bg-[#e7f8f1] text-mint" />
        <StatCard label="Open tickets" value="60" note="3 overdue across all orgs" icon="clipboard" tone="bg-[#fff0ec] text-coral" />
        <StatCard label="Gemini photo reads" value="1,284" note="Last 30 days · 78% confirmed" icon="sparkles" tone="bg-[#fff7e6] text-[#a86a05]" />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
        <Panel
          title="Organisations"
          subtitle="Tenants using the Paani Alert platform"
          action={<Link href="/app/super-admin/organisations" className="text-[0.8rem] font-bold text-ocean">View all →</Link>}
          padded={false}
        >
          <div className="divide-y divide-line">
            {organisations.map((org) => (
              <div key={org.name} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-mist text-ocean">
                    <Icon name={org.type === "NGO network" ? "droplet" : "building"} size={18} />
                  </span>
                  <div>
                    <p className="text-[0.9rem] font-bold text-ink">{org.name}</p>
                    <p className="font-mono text-[0.66rem] text-muted">
                      {org.city} · {org.zones} zones · {org.points.toLocaleString()} points
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[0.72rem] text-muted">{org.openTickets} open</span>
                  <PointStatusBadge status={org.status} />
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="System health" subtitle="All services operational">
          <div className="space-y-4">
            {[
              { name: "Ticket service", value: "99.98%", tone: "text-mint" },
              { name: "QR point registry", value: "99.99%", tone: "text-mint" },
              { name: "Gemini photo triage", value: "99.4%", tone: "text-mint" },
              { name: "Notifications", value: "99.95%", tone: "text-mint" },
            ].map((svc) => (
              <div key={svc.name} className="flex items-center justify-between border-b border-line pb-3 last:border-0 last:pb-0">
                <span className="flex items-center gap-2 text-[0.84rem] font-semibold text-ink">
                  <span className="h-2 w-2 rounded-full bg-mint" />
                  {svc.name}
                </span>
                <span className={`font-mono text-[0.76rem] font-bold ${svc.tone}`}>{svc.value}</span>
              </div>
            ))}
            <p className="rounded-xl bg-paper px-3 py-2.5 font-mono text-[0.64rem] text-muted">
              Illustrative uptime for this UI prototype
            </p>
          </div>
        </Panel>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Attention across tenants" subtitle="Latest high-priority tickets">
          <div className="space-y-3">
            {tickets.filter((t) => t.priority === "High").map((t) => (
              <Link
                key={t.id}
                href={`/app/tickets/${t.id}`}
                className="flex items-center justify-between rounded-xl border border-line px-4 py-3 transition-colors hover:bg-mist/40"
              >
                <div>
                  <p className="text-[0.86rem] font-bold text-ink">{t.id} · {t.pointId}</p>
                  <p className="text-[0.76rem] text-muted">{t.zone} · {t.category}</p>
                </div>
                <span className="font-mono text-[0.68rem] font-bold text-coral">{t.elapsed}</span>
              </Link>
            ))}
          </div>
        </Panel>

        <Panel title="Platform controls" subtitle="Common super admin actions">
          <div className="grid gap-2.5 sm:grid-cols-2">
            {[
              { label: "Invite a user", href: "/app/super-admin/users", icon: "users" as const },
              { label: "Onboard organisation", href: "/app/super-admin/organisations", icon: "building" as const },
              { label: "Configure AI triage", href: "/app/super-admin/settings", icon: "sparkles" as const },
              { label: "View all water points", href: "/app/water-points", icon: "mapPin" as const },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-3 rounded-xl border border-line bg-paper px-4 py-3.5 text-[0.82rem] font-bold text-ink transition-colors hover:border-ocean/30 hover:bg-ice"
              >
                <Icon name={item.icon} size={17} className="text-ocean" />
                {item.label}
              </Link>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
