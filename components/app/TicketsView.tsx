"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { PageHeader, Panel, DataTable, Avatar, PointStatusBadge } from "@/components/app/AppPrimitives";
import { statusMeta, type Ticket, type TicketStatus } from "@/lib/mock-data";

const statuses: ("All" | TicketStatus)[] = [
  "All", "new", "triage", "assigned", "on-site", "in-repair", "verified",
];

export function TicketsView({ tickets }: { tickets: Ticket[] }) {
  const [status, setStatus] = useState<"All" | TicketStatus>("All");
  const [query, setQuery] = useState("");

  const rows = tickets.filter((t) => {
    const matchStatus = status === "All" || t.status === status;
    const matchQuery = `${t.id} ${t.pointId} ${t.zone} ${t.category} ${t.assignee ?? ""}`
      .toLowerCase()
      .includes(query.toLowerCase());
    return matchStatus && matchQuery;
  });

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Shared workspace · Tickets"
        title="All repair tickets"
        description="Every reported water point fault across zones, from first photo to verified repair."
        actions={
          <Link
            href="/app/report"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-coral px-5 text-[0.85rem] font-bold text-white hover:bg-[#e25438]"
          >
            Report a fault <Icon name="arrowRight" size={15} />
          </Link>
        }
      />

      <Panel
        title={`Tickets (${rows.length})`}
        subtitle="Select a ticket to open the full timeline and field actions"
        padded={false}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 rounded-xl border border-line bg-paper px-3 py-2">
              <Icon name="search" size={15} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tickets"
                aria-label="Search tickets"
                className="w-40 bg-transparent text-[0.8rem] outline-none"
              />
            </div>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as "All" | TicketStatus)}
              aria-label="Filter by status"
              className="h-10 rounded-xl border border-line bg-paper px-3 text-[0.8rem] font-semibold text-ink outline-none"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s === "All" ? "All statuses" : statusMeta[s].label}
                </option>
              ))}
            </select>
          </div>
        }
      >
        {rows.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <p className="font-display text-[1.1rem] font-bold text-ink">
              {tickets.length === 0 ? "No tickets yet" : "No tickets match this filter"}
            </p>
            <p className="mt-2 text-[0.86rem] text-muted">
              {tickets.length === 0
                ? "Fault reports will appear here once the first ticket is created."
                : "Try a different status or clear the search box."}
            </p>
          </div>
        ) : (
          <DataTable
            headers={["Ticket", "Water point", "Fault", "Status", "Assignee", "Open", "Target"]}
            rows={rows.map((t) => [
              <Link key="id" href={`/app/tickets/${t.id}`} className="font-mono font-bold text-ocean hover:underline">{t.id}</Link>,
              <span key="p"><span className="block font-bold">{t.pointId}</span><span className="block text-[0.72rem] text-muted">{t.zone}</span></span>,
              <span key="f">{t.category}</span>,
              <PointStatusBadge key="s" status={statusMeta[t.status].label} />,
              t.assignee ? (
                <span key="a" className="flex items-center gap-2">
                  <Avatar initials={t.assignee.split(" ").map((p) => p[0]).join("")} tone="bg-ocean text-white" size="sm" />
                  {t.assignee}
                </span>
              ) : <span key="a" className="text-coral">Unassigned</span>,
              <span key="o" className="font-mono">{t.elapsed}</span>,
              <span key="t" className={`font-mono ${t.sla === "Overdue" ? "font-bold text-coral" : "text-muted"}`}>{t.sla}</span>,
            ])}
          />
        )}
      </Panel>
    </div>
  );
}
