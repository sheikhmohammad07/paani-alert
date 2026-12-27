"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icons";
import { StatusPill } from "@/components/ui";
import { PageHeader, Panel, Avatar, FaultPhoto, QrPlate, PointStatusBadge } from "@/components/app/AppPrimitives";
import { addTicketNote, advanceTicketStatus } from "@/lib/actions/tickets";
import { statusMeta, type Technician, type Ticket, type TicketStatus, type WaterPoint } from "@/lib/mock-data";

const nextStatus: Record<TicketStatus, TicketStatus> = {
  new: "triage",
  triage: "assigned",
  assigned: "on-site",
  "on-site": "in-repair",
  "in-repair": "verified",
  verified: "verified",
};

const advanceLabel: Record<TicketStatus, string> = {
  new: "Start triage",
  triage: "Move to assigned",
  assigned: "Mark on site",
  "on-site": "Start repair",
  "in-repair": "Verify & close",
  verified: "Repair verified",
};

export type ActivityItem = { title: string; detail: string; when: string };

export function TicketDetailView({
  ticket,
  point,
  technicians,
  activity = [],
}: {
  ticket: Ticket;
  point: WaterPoint | null;
  technicians: Technician[];
  activity?: ActivityItem[];
}) {
  const router = useRouter();
  const status = ticket.status;
  const [note, setNote] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [advancing, setAdvancing] = useState(false);
  const [noting, setNoting] = useState(false);

  const advance = async () => {
    if (status === "verified") return;
    setAdvancing(true);
    setError("");
    const result = await advanceTicketStatus(ticket.id, nextStatus[status]);
    setAdvancing(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setNotice(`Ticket moved to ${statusMeta[result.data.status].label}.`);
    router.refresh();
  };

  const saveNote = async () => {
    if (!note.trim()) {
      setError("Write a field note first.");
      return;
    }
    setNoting(true);
    setError("");
    const result = await addTicketNote(ticket.id, note, "Field note");
    setNoting(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setNote("");
    setNotice("Field note added to the ticket timeline.");
    router.refresh();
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
        eyebrow={`Ticket ${ticket.id} · ${ticket.zone}`}
        title={`${ticket.pointId} · ${ticket.category}`}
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
      {error ? (
        <p className="rounded-xl border border-[#f9d4ca] bg-[#fff0ec] px-4 py-3 text-[0.82rem] font-semibold text-[#c8472e]">
          {error}
        </p>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-5">
          <Panel title="Before & after photos" subtitle="Photo evidence attached to the report and repair">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <div className="h-44 overflow-hidden rounded-xl border border-line bg-paper">
                  {ticket.photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={ticket.photoUrl}
                      alt={`Reported fault at ${ticket.pointId}`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <FaultPhoto />
                  )}
                </div>
                <p className="mt-2 flex items-center gap-1.5 font-mono text-[0.66rem] text-muted">
                  <Icon name="camera" size={12} />
                  {ticket.photoUrl ? `Reporter photo · ${ticket.created}` : `No photo attached · ${ticket.created}`}
                </p>
              </div>
              <div>
                <div className="h-44 overflow-hidden rounded-xl border border-line">
                  <FaultPhoto variant={status === "verified" ? "fixed" : "pump"} />
                </div>
                <p className="mt-2 flex items-center gap-1.5 font-mono text-[0.66rem] text-muted">
                  <Icon name={status === "verified" ? "checkCircle" : "clock"} size={12} />
                  {status === "verified" ? "Repair confirmed at the point" : "After · awaiting repair photo"}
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
              {ticket.gemini ? (
                <>
                  <p className="mt-1.5 text-[0.86rem] text-ink">
                    Likely fault: <strong className="font-bold">{ticket.gemini}</strong> ·{" "}
                    {ticket.confidence}% confidence
                  </p>
                  <p className="mt-1 font-mono text-[0.66rem] text-muted">
                    {ticket.parts ? `Suggested parts: ${ticket.parts} · ` : ""}Suggestion only, coordinator confirms
                  </p>
                </>
              ) : (
                <p className="mt-1.5 text-[0.86rem] text-muted">
                  No suggestion was generated for this report — a coordinator confirms the fault from the
                  description.
                </p>
              )}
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
                      {done ? (
                        <Icon name="check" size={12} strokeWidth={2.8} />
                      ) : (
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

          <Panel title="Activity log" subtitle="Notes and updates recorded against this ticket">
            {activity.length === 0 ? (
              <p className="rounded-xl border border-dashed border-line bg-paper px-4 py-6 text-center text-[0.82rem] text-muted">
                No notes yet. Field notes and status updates appear here.
              </p>
            ) : (
              <ul className="space-y-3">
                {activity.map((item, i) => (
                  <li key={`${item.title}-${i}`} className="rounded-xl border border-line bg-paper p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[0.84rem] font-bold text-ink">{item.title}</p>
                      <span className="font-mono text-[0.64rem] text-muted">{item.when}</span>
                    </div>
                    <p className="mt-1 text-[0.8rem] leading-[1.6] text-muted">{item.detail}</p>
                  </li>
                ))}
              </ul>
            )}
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
                <div
                  key={k}
                  className="flex items-center justify-between border-b border-line pb-2.5 last:border-0 last:pb-0"
                >
                  <dt className="text-muted">{k}</dt>
                  <dd className={`font-semibold ${k === "Target" && v === "Overdue" ? "text-coral" : "text-ink"}`}>
                    {v}
                  </dd>
                </div>
              ))}
              <div className="flex items-center justify-between">
                <dt className="text-muted">Assigned to</dt>
                <dd className="flex items-center gap-2 font-semibold text-ink">
                  {ticket.assignee ? (
                    <>
                      <Avatar
                        initials={
                          technicians.find((t) => t.name === ticket.assignee)?.initials ??
                          ticket.assignee
                            .split(" ")
                            .map((p) => p[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()
                        }
                        tone="bg-ocean text-white"
                        size="sm"
                      />
                      {ticket.assignee}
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
              <div className="w-36 shrink-0">
                <QrPlate code={point?.qr ?? ticket.pointId} />
              </div>
              <div className="min-w-0 text-[0.8rem]">
                <p className="font-bold text-ink">{point?.name ?? ticket.pointName}</p>
                <p className="mt-1 text-muted">{point?.type ?? "Water point"}</p>
                <div className="mt-2.5">
                  <PointStatusBadge status={point?.status ?? "In repair"} />
                </div>
                <p className="mt-2 font-mono text-[0.64rem] text-muted">
                  Last checked {point?.lastCheck ?? ticket.created}
                </p>
              </div>
            </div>
          </Panel>

          <Panel title="Field actions" subtitle="Updates are written to Neon Postgres">
            <div className="space-y-3">
              <button
                type="button"
                disabled={status === "verified" || advancing}
                onClick={advance}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-ink text-[0.86rem] font-bold text-white transition-colors hover:bg-ocean disabled:cursor-not-allowed disabled:bg-muted/40"
              >
                <Icon name="wrench" size={16} />
                {advancing ? "Saving…" : advanceLabel[status]}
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
                  disabled={noting}
                  onClick={saveNote}
                  className="mt-2 inline-flex h-9 items-center gap-1.5 rounded-full border border-ocean/25 bg-mist px-4 text-[0.78rem] font-bold text-ocean hover:bg-ice disabled:opacity-60"
                >
                  <Icon name="send" size={14} /> {noting ? "Saving…" : "Save note"}
                </button>
              </div>
              <p className="font-mono text-[0.62rem] leading-[1.6] text-muted/70">
                Status changes move the ticket through the shared workflow; notes land in the activity log.
              </p>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
