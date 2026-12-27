"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { StatusPill } from "@/components/ui";
import { PageHeader, Panel, Avatar, FaultPhoto, QrPlate, PointStatusBadge } from "@/components/app/AppPrimitives";
import { statusMeta, type Technician, type Ticket, type TicketStatus, type WaterPoint } from "@/lib/mock-data";

const nextStatus: Record<TicketStatus, TicketStatus> = {
  new: "triage",
  triage: "assigned",
  assigned: "on-site",
  "on-site": "in-repair",
  "in-repair": "verified",
  verified: "verified",
};

export function TicketDetailView({
  ticket,
  point,
  technicians,
}: {
  ticket: Ticket;
  point: WaterPoint | null;
  technicians: Technician[];
}) {
  const [status, setStatus] = useState<TicketStatus>(ticket.status);
  const [assignee, setAssignee] = useState<string | null>(ticket.assignee);
  const [note, setNote] = useState("");
  const [notice, setNotice] = useState("");
  const previewAction = (label: string) => {
    if (status !== "verified") {
      setStatus(nextStatus[status]);
      if (status === "triage" && !assignee) setAssignee("Assigned technician");
    }
    setNotice(`UI preview: "${label}" updated the local view only â€” no data was saved.`);
  };

  return (
    <div className="space-y-7">
      <Link
        href="/app/tickets"
        className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-ocean hover:text-ink"
      >
        <Icon name="arrowRight" size={13} className="rotate-180" /> All tickets
      </Link>

      <PageHeader
        eyebrow={`Ticket ${ticket.id} Â· ${ticket.zone}`}
        title={`${ticket.pointId} Â· ${ticket.category}`}
        description={ticket.pointName}
        actions={
          <>
            <StatusPill tone={statusMeta[status].tone}>{statusMeta[status].label}</StatusPill>
            <Link
              href={`/app/track?ticket=${ticket.id}`}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white px-5 text-[0.85rem] font-bold text-ink hover:bg-mist"
            >
              Reporter view <Icon name="arrowUpRight" size={15} />
            </Link>
          </>
        }
      />

      {notice ? (
        <p className="rounded-xl border border-sky/30 bg-ice px-4 py-3 text-[0.82rem] font-semibold text-ocean">
          {notice}
        </p>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-5">
          <Panel title="Before & after photos" subtitle="Photo evidence attached to the report and repair">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <div className="h-44 overflow-hidden rounded-xl border border-line">
                  <FaultPhoto />
                </div>
                <p className="mt-2 flex items-center gap-1.5 font-mono text-[0.66rem] text-muted">
                  <Icon name="camera" size={12} /> Before Â· {ticket.created}
                </p>
              </div>
              <div>
                <div className="h-44 overflow-hidden rounded-xl border border-line">
                  <FaultPhoto variant={status === "verified" ? "fixed" : "pump"} />
                </div>
                <p className="mt-2 flex items-center gap-1.5 font-mono text-[0.66rem] text-muted">
                  <Icon name={status === "verified" ? "checkCircle" : "clock"} size={12} />
                  {status === "verified" ? "After Â· flow confirmed" : "After Â· awaiting repair photo"}
                </p>
              </div>
            </div>
          </Panel>

          <Panel title="Reporter description" subtitle={`Submitted by ${ticket.reporter}`}>
            <p className="rounded-xl bg-paper p-4 text-[0.9rem] leading-[1.7] text-ink">
              &ldquo;{ticket.note}&rdquo;
            </p>
            <div className="mt-4 rounded-xl border border-sky/30 bg-ice p-4">
              <p className="flex items-center gap-2 text-[0.8rem] font-bold text-ocean">
                <Icon name="sparkles" size={16} /> Gemini photo suggestion
              </p>
              <p className="mt-1.5 text-[0.86rem] text-ink">
                Likely fault: <strong className="font-bold">{ticket.gemini}</strong> Â· {ticket.confidence}% confidence
              </p>
              <p className="mt-1 font-mono text-[0.66rem] text-muted">
                Suggested parts: {ticket.parts} Â· Suggestion only, coordinator confirms
              </p>
            </div>
          </Panel>

          <Panel title="Repair timeline" subtitle="From first scan to verified water flow">
            <ol className="relative space-y-5 border-l border-line pl-6">
              {ticket.timeline.map((step, i) => {
                const done = step.state === "done" || (step.state === "current" && status === "verified");
                const current = step.state === "current" && status !== "verified";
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
                      <p className={`text-[0.88rem] font-bold ${i === 4 && !done ? "text-muted" : "text-ink"}`}>
                        {step.title}
                      </p>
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
          <Panel title="Ticket details" subtitle="Ticket record">
            <dl className="space-y-3 text-[0.84rem]">
              {[
                ["Ticket ID", ticket.id],
                ["Water point", ticket.pointId],
                ["Zone", ticket.zone],
                ["Priority", ticket.priority],
                ["Reported", ticket.created],
                ["Open for", ticket.elapsed],
                ["Target", ticket.sla],
                ["Reporter", ticket.reporter],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between border-b border-line pb-2.5 last:border-0 last:pb-0">
                  <dt className="text-muted">{k}</dt>
                  <dd className={`font-semibold ${k === "Target" && v === "Overdue" ? "text-coral" : "text-ink"}`}>{v}</dd>
                </div>
              ))}
              <div className="flex items-center justify-between">
                <dt className="text-muted">Assigned to</dt>
                <dd className="flex items-center gap-2 font-semibold text-ink">
                  {assignee ? (
                    <>
                      <Avatar
                        initials={technicians.find((t) => t.name === assignee)?.initials ?? "FT"}
                        tone="bg-ocean text-white"
                        size="sm"
                      />
                      {assignee}
                    </>
                  ) : (
                    <span className="text-coral">Unassigned</span>
                  )}
                </dd>
              </div>
            </dl>
          </Panel>

          <Panel title="Water point plate" subtitle="QR code fixed at the point">
            <div className="flex items-center gap-4">
              <div className="w-36 shrink-0"><QrPlate code={point?.qr ?? ticket.pointId} /></div>
              <div className="min-w-0 text-[0.8rem]">
                <p className="font-bold text-ink">{point?.name ?? ticket.pointName}</p>
                <p className="mt-1 text-muted">{point?.type ?? "Water point"}</p>
                <div className="mt-2.5"><PointStatusBadge status={point?.status ?? "In repair"} /></div>
                <p className="mt-2 font-mono text-[0.64rem] text-muted">
                  Last checked {point?.lastCheck ?? ticket.created}
                </p>
              </div>
            </div>
          </Panel>

          <Panel title="Field action preview" subtitle="Interactive UI only â€” nothing is persisted">
            <div className="space-y-3">
              <button
                type="button"
                disabled={status === "verified"}
                onClick={() => previewAction(status === "triage" ? "Assign repair" : "Advance status")}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-ink text-[0.86rem] font-bold text-white transition-colors hover:bg-ocean disabled:cursor-not-allowed disabled:bg-muted/40"
              >
                <Icon name="wrench" size={16} />
                {status === "new"
                  ? "Start triage"
                  : status === "triage"
                    ? "Assign repair"
                    : status === "assigned"
                      ? "Mark on site"
                      : status === "on-site"
                        ? "Start repair"
                        : status === "in-repair"
                          ? "Verify & close"
                          : "Repair verified"}
              </button>
              <div>
                <label htmlFor="ticket-note" className="block text-[0.76rem] font-bold text-ink">
                  Add field note
                </label>
                <textarea
                  id="ticket-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Replaced outlet valve, flow restored..."
                  className="mt-1.5 w-full rounded-xl border border-line bg-paper p-3 text-[0.82rem] outline-none focus:border-azure"
                />
                <button
                  type="button"
                  onClick={() => {
                    setNotice(note.trim()
                      ? "UI preview: field note added to this browser view only â€” no data was saved."
                      : "Write a field note first to preview adding it.");
                    setNote("");
                  }}
                  className="mt-2 inline-flex h-9 items-center gap-1.5 rounded-full border border-ocean/25 bg-mist px-4 text-[0.78rem] font-bold text-ocean hover:bg-ice"
                >
                  <Icon name="send" size={14} /> Preview note
                </button>
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

