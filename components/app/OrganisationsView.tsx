"use client";

import { useActionState, useState } from "react";
import { Icon } from "@/components/Icons";
import { PageHeader, Panel, PointStatusBadge, DataTable } from "@/components/app/AppPrimitives";
import { createOrganisation, type CreateOrgState } from "@/lib/actions/tickets";
import type { Organisation } from "@/lib/mock-data";

export function OrganisationsView({ organisations }: { organisations: Organisation[] }) {
  const [query, setQuery] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [state, formAction, pending] = useActionState<CreateOrgState, FormData>(createOrganisation, {});

  const filtered = organisations.filter((o) =>
    `${o.name} ${o.city} ${o.status}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Super Admin · Tenants"
        title="Organisations"
        description="Every network running on Paani Alert, from small community water points to city-wide water services."
        actions={
          <button
            type="button"
            onClick={() => setShowNew((v) => !v)}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-[0.85rem] font-bold text-white hover:bg-ocean"
          >
            {showNew ? "Close form" : "Onboard organisation"}
            <Icon name={showNew ? "close" : "arrowUpRight"} size={15} />
          </button>
        }
      />

      {showNew ? (
        <Panel
          title="New organisation"
          subtitle={state.id ? `Created ${state.id}` : "Onboard a new water network onto Paani Alert"}
        >
          <form action={formAction} className="grid gap-4 md:grid-cols-[1fr_1fr_1fr_auto] md:items-end">
            <div>
              <label htmlFor="org-name" className="block text-[0.78rem] font-bold text-ink">
                Organisation name
              </label>
              <input
                id="org-name"
                name="name"
                required
                placeholder="e.g. City Water Services"
                className="mt-1.5 h-10 w-full rounded-xl border border-line bg-paper px-3 text-[0.85rem] outline-none focus:border-azure"
              />
            </div>
            <div>
              <label htmlFor="org-type" className="block text-[0.78rem] font-bold text-ink">
                Type
              </label>
              <select
                id="org-type"
                name="type"
                className="mt-1.5 h-10 w-full rounded-xl border border-line bg-paper px-3 text-[0.85rem] outline-none focus:border-azure"
              >
                <option>Municipal utility</option>
                <option>NGO network</option>
                <option>Community trust</option>
              </select>
            </div>
            <div>
              <label htmlFor="org-city" className="block text-[0.78rem] font-bold text-ink">
                City
              </label>
              <input
                id="org-city"
                name="city"
                required
                placeholder="e.g. Karachi"
                className="mt-1.5 h-10 w-full rounded-xl border border-line bg-paper px-3 text-[0.85rem] outline-none focus:border-azure"
              />
            </div>
            <button
              type="submit"
              disabled={pending}
              className="h-10 rounded-full bg-coral px-5 text-[0.84rem] font-bold text-white hover:bg-[#e25438] disabled:opacity-60"
            >
              {pending ? "Creating…" : "Onboard"}
            </button>
          </form>
          {state.error ? (
            <p className="mt-4 rounded-xl border border-[#f9d4ca] bg-[#fff0ec] px-4 py-2.5 text-[0.8rem] font-semibold text-[#c8472e]">
              {state.error}
            </p>
          ) : null}
          {state.id ? (
            <p className="mt-4 rounded-xl bg-[#e7f8f1] px-4 py-2.5 text-[0.8rem] font-semibold text-[#0f7c5b]">
              Organisation saved. It now appears in the directory below.
            </p>
          ) : null}
        </Panel>
      ) : null}

      <Panel
        title={`All organisations (${filtered.length})`}
        subtitle="Onboarded organisations will appear here"
        padded={false}
        action={
          <div className="flex items-center gap-2 rounded-xl border border-line bg-paper px-3 py-2 text-muted">
            <Icon name="search" size={15} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter organisations"
              aria-label="Filter organisations"
              className="w-44 bg-transparent text-[0.8rem] text-ink outline-none placeholder:text-muted/60"
            />
          </div>
        }
      >
        {filtered.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <p className="font-display text-[1.1rem] font-bold text-ink">
              {organisations.length === 0 ? "No organisations yet" : "No organisations match"}
            </p>
            <p className="mt-2 text-[0.86rem] text-muted">
              {organisations.length === 0
                ? "Onboard the first organisation to start setting up zones and water points."
                : "Try a different search term."}
            </p>
          </div>
        ) : (
          <DataTable
            headers={["Organisation", "Type / City", "Zones", "Water points", "Open tickets", "Status", "Joined"]}
            rows={filtered.map((o) => [
              <span key="n" className="font-bold">{o.name}</span>,
              <span key="t" className="text-muted">{o.type} · {o.city}</span>,
              <span key="z" className="font-mono">{o.zones}</span>,
              <span key="p" className="font-mono">{o.points.toLocaleString()}</span>,
              <span key="o" className="font-mono">{o.openTickets}</span>,
              <PointStatusBadge key="s" status={o.status} />,
              <span key="j" className="font-mono text-muted">{o.joined}</span>,
            ])}
          />
        )}
      </Panel>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { title: "Start small", body: "Begin with a single community network and add zones as you grow.", icon: "droplet" as const },
          { title: "City ready", body: "Multi-zone routing and department roles for municipal water services.", icon: "building" as const },
          { title: "Isolated data", body: "Each organisation has its own points, tickets, users, and settings.", icon: "shield" as const },
        ].map((item) => (
          <div key={item.title} className="rounded-[20px] border border-line bg-white p-5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-mist text-ocean">
              <Icon name={item.icon} size={18} />
            </span>
            <h3 className="mt-4 font-display text-[1rem] font-bold text-ink">{item.title}</h3>
            <p className="mt-1.5 text-[0.84rem] leading-[1.65] text-muted">{item.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
