"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { StatusPill } from "@/components/ui";
import { PageHeader, Panel, FaultPhoto, Avatar, PointStatusBadge } from "@/components/app/AppPrimitives";
import { statusMeta, type Ticket } from "@/lib/mock-data";
import { findTicket } from "@/lib/actions/tickets";

export function TrackReportView({
  initialTicket = "",
  initialData = null,
  recent = [],
}: {
  initialTicket?: string;
  initialData?: Ticket | null;
  recent?: Ticket[];
}) {
  const [query, setQuery] = useState(initialTicket.toUpperCase());
  const [ticket, setTicket] = useState<Ticket | null>(initialData);
  const [searched, setSearched] = useState(Boolean(initialTicket));
  const [looking, setLooking] = useState(false);

  const lookup = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = query.trim();
    if (!id) return;
    setLooking(true);
    const found = await findTicket(id);
    setLooking(false);
    setTicket(found);
    setSearched(true);
  };

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Reporter Â· Track a repair"
        title="Follow your report until it is fixed"
        description="Enter your ticket ID to see where your water point fault stands, who is working on it, and the verification photo."
        actions={
          <Link
            href="/app/report"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-coral px-5 text-[0.85rem] font-bold text-white hover:bg-[#e25438]"
          >
            Report another fault <Icon name="arrowRight" size={15} />
          </Link>
        }
      />

      <Panel title="Look up a ticket" subtitle="Enter the ticket ID you received after reporting">
        <form onSubmit={lookup} className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Icon name="search" size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ocean" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. PA-0001"
              aria-label="Ticket ID"
              className="h-12 w-full rounded-full border border-line bg-paper pl-11 pr-4 font-mono text-[0.9rem] font-bold uppercase text-ink outline-none focus:border-azure"
            />
          </div>
          <button
            type="submit"
            disabled={looking}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-7 text-[0.88rem] font-bold text-white hover:bg-ocean disabled:cursor-not-allowed disabled:opacity-60"
          >
            {looking ? "Looking up…" : "Track ticket"} <Icon name="arrowRight" size={15} />
          </button>
        </form>
        {recent.length > 0 ? (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="font-mono text-[0.64rem] uppercase tracking-[0.08em] text-muted">Recent tickets:</span>
            {recent.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setQuery(t.id);
                  setTicket(t);
                  setSearched(false);
                }}
                className={`rounded-full border px-3 py-1 font-mono text-[0.68rem] font-bold transition-colors ${
                  query.trim().toUpperCase() === t.id
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-white text-ocean hover:bg-mist"
                }`}
              >
                {t.id}
              </button>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-[0.8rem] text-muted">No tickets yet. When a report is submitted, you can track it here.</p>
        )}
      </Panel>

      {!ticket ? (
        <div className="rounded-[20px] border border-line bg-white p-7 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-mist text-ocean">
            <Icon name={searched && query.trim() ? "alert" : "search"} size={22} />
          </span>
          <h2 className="mt-4 font-display text-[1.2rem] font-bold text-ink">
            {searched && query.trim()
              ? `No ticket found for "${query.trim().toUpperCase()}"`
              : "Enter a ticket ID to begin"}
          </h2>
          <p className="mt-2 text-[0.86rem] text-muted">
            {searched && query.trim()
              ? "Check the ID and try again."
              : "Your ticket ID is shown after you submit a fault report."}
          </p>
        </div>
      ) : (
        <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5">
            <div className="rounded-[22px] border border-line bg-deep p-6 text-white marine-grid">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-sky">
                    {ticket.id} Â· {ticket.zone}
                  </p>
                  <h2 className="mt-2 font-display text-[1.6rem] font-bold">
                    {ticket.category} at {ticket.pointId}
                  </h2>
                </div>
                <StatusPill tone={statusMeta[ticket.status].tone}>{statusMeta[ticket.status].label}</StatusPill>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Reported", value: ticket.created },
                  { label: "Open for", value: ticket.elapsed },
                  { label: "Target", value: ticket.sla },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl border border-white/12 bg-white/6 p-3.5">
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-white/50">{item.label}</p>
                    <p className={`mt-1 font-display text-[1rem] font-bold ${item.value === "Overdue" ? "text-coral" : "text-white"}`}>
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <Panel title="Progress" subtitle="Every step from your report to verified water flow">
              <ol className="relative space-y-5 border-l border-line pl-6">
                {ticket.timeline.map((step) => {
                  const done = step.state === "done";
                  const current = step.state === "current";
                  return (
                    <li key={step.title} className="relative">
                      <span
                        className={`absolute -left-[31px] grid h-[22px] w-[22px] place-items-center rounded-full border-2 ${
                          done
                            ? "border-mint bg-mint text-white"
                            : current
                              ? "border-amber bg-[#fff7e6] text-[#a86a05]"
                              : "border-line bg-white text-muted"
                        }`}
                      >
                        {done ? <Icon name="check" size={12} strokeWidth={2.8} /> : (
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        )}
                      </span>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-[0.88rem] font-bold text-ink">{step.title}</p>
                        <span className="font-mono text-[0.66rem] text-muted">{step.time}</span>
                      </div>
                      <p className="mt-0.5 text-[0.8rem] text-muted">{step.detail}</p>
                    </li>
                  );
                })}
              </ol>
            </Panel>
          </div>

          <div className="space-y-5">
            <Panel title="Your report" subtitle={`Submitted by ${ticket.reporter}`}>
              <div className="h-40 overflow-hidden rounded-xl border border-line">
                <FaultPhoto variant={ticket.status === "verified" ? "fixed" : "leak"} />
              </div>
              <p className="mt-3 rounded-xl bg-paper p-3.5 text-[0.84rem] leading-[1.65] text-ink">
                &ldquo;{ticket.note}&rdquo;
              </p>
              <p className="mt-3 text-[0.8rem] text-muted">
                {ticket.pointName} Â· {ticket.pointId}
              </p>
              <div className="mt-2.5"><PointStatusBadge status={ticket.status === "verified" ? "Flowing" : "In repair"} /></div>
            </Panel>

            <Panel title="Assigned technician" subtitle="Working on your water point">
              {ticket.assignee ? (
                <div className="flex items-center gap-3 rounded-xl border border-line bg-paper p-4">
                  <Avatar initials={ticket.assignee.split(" ").map((p) => p[0]).join("")} tone="bg-ocean text-white" />
                  <div>
                    <p className="text-[0.9rem] font-bold text-ink">{ticket.assignee}</p>
                    <p className="font-mono text-[0.66rem] text-muted">{ticket.zone} maintenance team</p>
                  </div>
                </div>
              ) : (
                <p className="rounded-xl bg-[#fff7e6] p-4 text-[0.84rem] font-semibold text-[#a86a05]">
                  A coordinator is reviewing your report and will assign a technician shortly.
                </p>
              )}
              {ticket.gemini ? (
                <div className="mt-3 rounded-xl border border-sky/30 bg-ice p-3.5 text-[0.8rem] text-ink">
                  <span className="inline-flex items-center gap-1.5 font-bold text-ocean">
                    <Icon name="sparkles" size={14} /> Gemini preview
                  </span>
                  <p className="mt-1">{ticket.gemini} Â· {ticket.confidence}% match</p>
                </div>
              ) : null}
            </Panel>

            <Panel title="Need help?" subtitle="Support contacts">
              <div className="space-y-2.5 text-[0.82rem]">
                <p className="flex items-center gap-2.5 rounded-xl border border-line bg-paper px-4 py-3 text-ink">
                  <Icon name="phone" size={16} className="text-ocean" /> Helpline Â· Add contact number
                </p>
                <p className="flex items-center gap-2.5 rounded-xl border border-line bg-paper px-4 py-3 text-ink">
                  <Icon name="mail" size={16} className="text-ocean" /> support@paanialert.org
                </p>
              </div>
            </Panel>
          </div>
        </div>
      )}
    </div>
  );
}
