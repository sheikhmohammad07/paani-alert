"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { PageHeader, Avatar, FaultPhoto, PointStatusBadge } from "@/components/app/AppPrimitives";
import { assignTicket } from "@/lib/actions/tickets";
import { statusMeta, type Technician, type Ticket } from "@/lib/mock-data";

const filters = ["All open", "New", "In triage", "Assigned", "Overdue"] as const;

export function CoordinatorQueueView({
  tickets,
  technicians,
}: {
  tickets: Ticket[];
  technicians: (Technician & { userId: string })[];
}) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All open");
  const [assigning, setAssigning] = useState<Ticket | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const visible = tickets.filter((t) => {
    if (t.status === "verified") return false;
    if (filter === "New") return t.status === "new";
    if (filter === "In triage") return t.status === "triage";
    if (filter === "Assigned") return t.status === "assigned" || t.status === "on-site" || t.status === "in-repair";
    if (filter === "Overdue") return t.sla === "Overdue";
    return true;
  });

  const initialsFor = (name: string) =>
    technicians.find((x) => x.name === name)?.initials ??
    name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();

  const assign = async (technicianUserId: string) => {
    if (!assigning) return;
    setPendingId(assigning.id);
    setError("");
    const result = await assignTicket(assigning.id, technicianUserId);
    setPendingId(null);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setAssigning(null);
  };

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Zone Coordinator"
        title="Triage & assignment queue"
        description="Review incoming photo reports, confirm the likely fault, and assign the right technician — all from one queue."
        actions={
          <>
            <span className="inline-flex h-10 items-center rounded-full border border-line bg-white px-4 font-mono text-[0.72rem] font-semibold text-muted">
              {visible.length} ticket{visible.length === 1 ? "" : "s"} in view
            </span>
            <Link
              href="/app/technician"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-[0.85rem] font-bold text-white hover:bg-ocean"
            >
              View field team <Icon name="arrowRight" size={15} />
            </Link>
          </>
        }
      />

      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-2 text-[0.82rem] font-bold transition-colors ${
              filter === f
                ? "border-ink bg-ink text-white"
                : "border-line bg-white text-muted hover:border-ink/30 hover:text-ink"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="rounded-[20px] border border-dashed border-line bg-white px-6 py-14 text-center">
          <p className="font-display text-[1.1rem] font-bold text-ink">
            {tickets.length === 0 ? "No tickets in the queue" : "Nothing matches this filter"}
          </p>
          <p className="mt-2 text-[0.86rem] text-muted">
            {tickets.length === 0
              ? "New fault reports will appear here for triage and assignment."
              : "Try a different filter to see the rest of the queue."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {visible.map((t) => {
            const assignee = t.assignee;
            return (
              <div
                key={t.id}
                className="grid gap-4 rounded-[20px] border border-line bg-white p-5 lg:grid-cols-[100px_1fr_auto] lg:items-center"
              >
                <Link href={`/app/tickets/${t.id}`} className="block h-[76px] w-[100px] overflow-hidden rounded-xl border border-line">
                  <FaultPhoto />
                </Link>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link href={`/app/tickets/${t.id}`} className="font-mono text-[0.75rem] font-bold text-ocean hover:underline">
                      {t.id}
                    </Link>
                    <span className="font-mono text-[0.72rem] font-bold text-ink">{t.pointId}</span>
                    <PointStatusBadge status={statusMeta[t.status].label} />
                    {t.priority === "High" ? (
                      <span className="rounded-full bg-[#fff0ec] px-2 py-0.5 text-[0.64rem] font-bold text-[#c8472e]">High priority</span>
                    ) : null}
                    {t.sla === "Overdue" ? (
                      <span className="rounded-full bg-coral px-2 py-0.5 text-[0.64rem] font-bold text-white">Overdue</span>
                    ) : null}
                  </div>
                  <h3 className="mt-2 font-display text-[1rem] font-bold text-ink">
                    {t.category} · {t.pointName}
                  </h3>
                  <p className="mt-1 text-[0.82rem] text-muted">&ldquo;{t.note}&rdquo;</p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-3 font-mono text-[0.66rem] text-muted">
                    {t.gemini ? (
                      <span className="inline-flex items-center gap-1 text-ocean">
                        <Icon name="sparkles" size={12} /> Suggestion: {t.gemini} ({t.confidence}%)
                      </span>
                    ) : null}
                    <span>Reported {t.created}</span>
                    <span>Open {t.elapsed}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 lg:flex-col lg:items-end">
                  {assignee ? (
                    <div className="flex items-center gap-2">
                      <Avatar initials={initialsFor(assignee)} tone="bg-ocean text-white" size="sm" />
                      <div className="text-left lg:text-right">
                        <p className="text-[0.78rem] font-bold text-ink">{assignee}</p>
                        <p className="font-mono text-[0.62rem] text-muted">{t.sla}</p>
                      </div>
                    </div>
                  ) : (
                    <span className="font-mono text-[0.68rem] text-coral">Unassigned</span>
                  )}
                  <button
                    type="button"
                    onClick={() => setAssigning(t)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ocean/25 bg-mist px-4 text-[0.78rem] font-bold text-ocean transition-colors hover:bg-ice"
                  >
                    {assignee ? "Reassign" : "Assign repair"} <Icon name="arrowRight" size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {assigning ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button type="button" aria-label="Close assignment panel" onClick={() => setAssigning(null)} className="absolute inset-0 bg-deep/60" />
          <div className="relative z-10 w-full max-w-lg rounded-[24px] border border-line bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.1em] text-ocean">
                  Assign repair · {assigning.id}
                </p>
                <h2 className="mt-1 font-display text-[1.3rem] font-bold text-ink">
                  {assigning.pointId} · {assigning.category}
                </h2>
              </div>
              <button type="button" onClick={() => setAssigning(null)} className="grid h-8 w-8 place-items-center rounded-lg bg-paper text-muted" aria-label="Close">
                <Icon name="close" size={16} />
              </button>
            </div>

            <div className="mt-4 rounded-xl border border-sky/30 bg-ice p-3.5 text-[0.82rem] text-ink">
              <span className="inline-flex items-center gap-1.5 font-bold text-ocean">
                <Icon name="sparkles" size={14} /> Fault suggestion
              </span>
              <p className="mt-1">
                {assigning.gemini
                  ? `${assigning.gemini} · ${assigning.confidence}% match · Parts: ${assigning.parts || "to be confirmed"}`
                  : "No photo suggestion — confirm the fault from the reporter's description."}
              </p>
            </div>

            <p className="mt-5 text-[0.78rem] font-bold uppercase tracking-[0.08em] text-muted">
              Choose a technician
            </p>
            {error ? (
              <p className="mt-2.5 rounded-xl border border-[#f9d4ca] bg-[#fff0ec] px-3.5 py-2.5 text-[0.8rem] font-semibold text-[#c8472e]">
                {error}
              </p>
            ) : null}
            <div className="mt-2.5 space-y-2">
              {technicians.length === 0 ? (
                <p className="rounded-xl border border-dashed border-line bg-paper px-4 py-6 text-center text-[0.82rem] text-muted">
                  No technicians yet — sign up an account with the Field Technician role to add one.
                </p>
              ) : (
                technicians.map((tech) => (
                  <button
                    key={tech.userId}
                    type="button"
                    disabled={pendingId !== null}
                    onClick={() => assign(tech.userId)}
                    className="flex w-full items-center gap-3 rounded-xl border border-line px-3.5 py-3 text-left transition-colors hover:border-azure hover:bg-ice disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Avatar initials={tech.initials} tone="bg-ocean text-white" size="sm" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.85rem] font-bold text-ink">{tech.name}</span>
                      <span className="block font-mono text-[0.65rem] text-muted">
                        {tech.zone} · {tech.active} active · avg {tech.avg}
                      </span>
                    </span>
                    <span className="font-mono text-[0.66rem] font-semibold text-ocean">
                      {pendingId === assigning.id ? "Assigning…" : "Assign →"}
                    </span>
                  </button>
                ))
              )}
            </div>
            <p className="mt-4 font-mono text-[0.62rem] text-muted/70">
              Assignment moves the ticket into the field workflow
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
