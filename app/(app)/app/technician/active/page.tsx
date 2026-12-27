"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { StatusPill } from "@/components/ui";
import { PageHeader, Panel, FaultPhoto, QrPlate } from "@/components/app/AppPrimitives";
import { statusMeta, tickets } from "@/lib/mock-data";

const steps = [
  "Arrived on site & scanned QR",
  "Isolated the fault",
  "Completed the repair",
  "Restored water flow & checked pressure",
];

export default function ActiveJobPage() {
  const ticket = tickets.find((t) => t.status === "in-repair" || t.status === "on-site" || t.status === "assigned") ?? null;
  const [checked, setChecked] = useState<boolean[]>([false, false, false, false]);
  const [afterPhoto, setAfterPhoto] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [notice, setNotice] = useState("");
  const [status, setStatus] = useState(ticket?.status ?? "assigned");

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAfterPhoto(file.name);
    setNotice(`UI preview: attached "${file.name}" as the after-photo. No file was uploaded.`);
  };

  const advance = (label: string, next: "on-site" | "in-repair" | "verified") => {
    setStatus(next);
    setNotice(`UI preview: "${label}" changed the local status only â€” no backend was contacted.`);
  };

  if (!ticket) {
    return (
      <div className="space-y-7">
        <Link
          href="/app/technician"
          className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-ocean hover:text-ink"
        >
          <Icon name="arrowRight" size={13} className="rotate-180" /> My jobs
        </Link>
        <PageHeader
          eyebrow="Active job"
          title="No active job right now"
          description="When a coordinator assigns you a repair, the active job workspace will appear here."
          actions={
            <Link
              href="/app/technician"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-[0.85rem] font-bold text-white hover:bg-ocean"
            >
              View my jobs <Icon name="arrowRight" size={15} />
            </Link>
          }
        />
        <div className="rounded-[22px] border border-dashed border-line bg-white px-6 py-14 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-mist text-ocean">
            <Icon name="wrench" size={22} />
          </span>
          <p className="mt-4 font-display text-[1.1rem] font-bold text-ink">You&apos;re all caught up</p>
          <p className="mt-2 text-[0.86rem] text-muted">New assignments will show your route, checklist, and photo capture here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <Link
        href="/app/technician"
        className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-ocean hover:text-ink"
      >
        <Icon name="arrowRight" size={13} className="rotate-180" /> My jobs
      </Link>

      <PageHeader
        eyebrow={`Active job Â· ${ticket.id}`}
        title={`${ticket.pointId} Â· ${ticket.category}`}
        description={ticket.pointName}
        actions={
          <>
            <StatusPill tone={statusMeta[status].tone}>{statusMeta[status].label}</StatusPill>
            <Link
              href={`/app/tickets/${ticket.id}`}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white px-5 text-[0.85rem] font-bold text-ink hover:bg-mist"
            >
              Full ticket <Icon name="arrowUpRight" size={15} />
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
          <Panel title="Photo evidence" subtitle="Before-photo from reporter, after-photo from your field visit">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <div className="h-48 overflow-hidden rounded-xl border border-line">
                  <FaultPhoto />
                </div>
                <p className="mt-2 font-mono text-[0.66rem] text-muted">Before Â· {ticket.created}</p>
              </div>
              <div>
                {afterPhoto ? (
                  <div className="relative h-48 overflow-hidden rounded-xl border border-[#c4ebdc]">
                    <FaultPhoto variant="fixed" />
                    <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[0.6rem] text-white">
                      <Icon name="camera" size={11} /> {afterPhoto}
                    </span>
                  </div>
                ) : (
                  <label className="flex h-48 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-ocean/30 bg-mist/40 p-4 text-center transition-colors hover:bg-ice">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-ocean">
                      <Icon name="camera" size={22} />
                    </span>
                    <span className="mt-3 text-[0.86rem] font-bold text-ink">Attach after-photo</span>
                    <span className="mt-1 text-[0.76rem] text-muted">Show clean water flow at the point</span>
                    <span className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-ocean">
                      Choose image Â· UI preview
                    </span>
                    <input type="file" accept="image/*" onChange={handlePhoto} className="sr-only" />
                  </label>
                )}
                <p className="mt-2 font-mono text-[0.66rem] text-muted">
                  {afterPhoto ? "Preview only â€” no upload occurred" : "After Â· awaiting photo"}
                </p>
              </div>
            </div>
          </Panel>

          <Panel title="Repair checklist" subtitle={`${checked.filter(Boolean).length} of ${steps.length} steps marked`}>
            <div className="space-y-2.5">
              {steps.map((step, i) => (
                <label
                  key={step}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 text-[0.86rem] transition-colors ${
                    checked[i] ? "border-[#c4ebdc] bg-[#f2fbf7] font-semibold text-ink" : "border-line bg-paper text-muted"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked[i]}
                    onChange={() => setChecked((c) => c.map((v, idx) => (idx === i ? !v : v)))}
                    className="h-4 w-4 accent-[#1ea97c]"
                  />
                  <span className="flex-1">{step}</span>
                  <span className="font-mono text-[0.62rem] text-muted/70">0{i + 1}</span>
                </label>
              ))}
            </div>
          </Panel>

          <Panel title="Field note & parts" subtitle="Added to the shared ticket timeline in a live app">
            <div className="space-y-4">
              <div>
                <label htmlFor="field-note" className="block text-[0.8rem] font-bold text-ink">
                  What did you fix?
                </label>
                <textarea
                  id="field-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Replaced outlet valve and seal; pressure back to normal."
                  className="mt-1.5 w-full rounded-xl border border-line bg-paper p-3 text-[0.84rem] outline-none focus:border-azure"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-paper p-3.5">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.08em] text-muted">Suggested parts</p>
                  <p className="mt-1 text-[0.86rem] font-bold text-ink">{ticket.parts || "No suggestion yet"}</p>
                </div>
                <div className="rounded-xl border border-line bg-paper p-3.5">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.08em] text-muted">Gemini suggestion</p>
                  <p className="mt-1 text-[0.86rem] font-bold text-ink">{ticket.gemini ? `${ticket.gemini} Â· ${ticket.confidence}%` : "No suggestion yet"}</p>
                </div>
              </div>
            </div>
          </Panel>
        </div>

        <div className="space-y-5">
          <Panel title="Update status" subtitle="Preview the field workflow step by step">
            <div className="space-y-2.5">
              <button
                type="button"
                disabled={status !== "assigned"}
                onClick={() => advance("Arrived on site", "on-site")}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-ocean/25 bg-mist text-[0.84rem] font-bold text-ocean transition-colors hover:bg-ice disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Icon name="mapPin" size={16} /> Arrived on site
              </button>
              <button
                type="button"
                disabled={status !== "on-site"}
                onClick={() => advance("Repair started", "in-repair")}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-amber text-[0.84rem] font-bold text-[#422800] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Icon name="wrench" size={16} /> Repair started
              </button>
              <button
                type="button"
                disabled={status !== "in-repair"}
                onClick={() => advance("Mark fixed & request verification", "verified")}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-mint text-[0.84rem] font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Icon name="checkCircle" size={16} /> Mark fixed & request verification
              </button>
            </div>
            <p className="mt-4 rounded-xl bg-paper px-3.5 py-2.5 font-mono text-[0.62rem] leading-[1.6] text-muted">
              UI preview only Â· a coordinator verifies the repair before the ticket closes
            </p>
          </Panel>

          <Panel title="Point QR plate" subtitle="Scan to confirm you are at the right water point">
            <div className="flex flex-col items-center gap-3">
              <QrPlate code={`PAANI-${ticket.pointId}`} />
              <button
                type="button"
                onClick={() => setNotice("UI preview: camera QR scan would open here.")}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-paper px-5 text-[0.8rem] font-bold text-ink hover:bg-mist"
              >
                <Icon name="qr" size={15} /> Scan point QR
              </button>
            </div>
          </Panel>

          <Panel title="Report details" subtitle={`Reported by ${ticket.reporter}`}>
            <p className="rounded-xl bg-paper p-3.5 text-[0.82rem] leading-[1.65] text-ink">
              &ldquo;{ticket.note}&rdquo;
            </p>
          </Panel>
        </div>
      </div>
    </div>
  );
}
