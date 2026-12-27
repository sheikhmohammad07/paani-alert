"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icons";
import { StatusPill } from "@/components/ui";
import { PageHeader, Panel, FaultPhoto, QrPlate } from "@/components/app/AppPrimitives";
import {
  addTicketNote,
  advanceTicketStatus,
  uploadRepairPhoto,
} from "@/lib/actions/tickets";
import { statusMeta, type Ticket, type TicketStatus, type WaterPoint } from "@/lib/mock-data";

const steps = [
  "Arrived on site & scanned QR",
  "Isolated the fault",
  "Completed the repair",
  "Restored water flow & checked pressure",
];

const nextStep: Partial<Record<TicketStatus, { to: TicketStatus; label: string; icon: "mapPin" | "wrench" | "checkCircle" }>> = {
  assigned: { to: "on-site", label: "Arrived on site", icon: "mapPin" },
  "on-site": { to: "in-repair", label: "Repair started", icon: "wrench" },
  "in-repair": { to: "verified", label: "Mark fixed & request verification", icon: "checkCircle" },
};

export function ActiveJobView({ ticket, point }: { ticket: Ticket; point: WaterPoint | null }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [checked, setChecked] = useState<boolean[]>([false, false, false, false]);
  const [afterPhoto, setAfterPhoto] = useState<string | null>(ticket.afterPhotoUrl);
  const [note, setNote] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const status = ticket.status;
  const action = nextStep[status];

  const handlePhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPending(true);
    setError("");
    const result = await uploadRepairPhoto(ticket.id, file);
    setPending(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setAfterPhoto(result.data.url);
    setNotice("After-photo attached to the ticket.");
    router.refresh();
  };

  const advance = async () => {
    if (!action) return;
    setPending(true);
    setError("");
    const result = await advanceTicketStatus(ticket.id, action.to);
    setPending(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setNotice(`Ticket moved to ${statusMeta[result.data.status].label}.`);
    router.refresh();
  };

  const saveNote = async () => {
    if (note.trim().length < 2) {
      setError("Write a short field note first.");
      return;
    }
    setPending(true);
    setError("");
    const result = await addTicketNote(ticket.id, note, "Field note");
    setPending(false);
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
        href="/app/technician"
        className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-ocean hover:text-ink"
      >
        <Icon name="arrowRight" size={13} className="rotate-180" /> My jobs
      </Link>

      <PageHeader
        eyebrow={`Active job · ${ticket.id}`}
        title={`${ticket.pointId} · ${ticket.category}`}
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
      {error ? (
        <p className="rounded-xl border border-[#f9d4ca] bg-[#fff0ec] px-4 py-3 text-[0.82rem] font-semibold text-[#c8472e]">
          {error}
        </p>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-5">
          <Panel title="Photo evidence" subtitle="Before-photo from reporter, after-photo from your field visit">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <div className="h-48 overflow-hidden rounded-xl border border-line bg-paper">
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
                <p className="mt-2 font-mono text-[0.66rem] text-muted">
                  {ticket.photoUrl ? `Before · ${ticket.created}` : `No photo attached · ${ticket.created}`}
                </p>
              </div>
              <div>
                {afterPhoto ? (
                  <div className="relative h-48 overflow-hidden rounded-xl border border-[#c4ebdc]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={afterPhoto}
                      alt={`Repair confirmed at ${ticket.pointId}`}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[0.6rem] text-white">
                      <Icon name="camera" size={11} /> After photo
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
                      {pending ? "Uploading…" : "Choose image · max 8 MB"}
                    </span>
                    <input
                      ref={fileRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhoto}
                      disabled={pending}
                      className="sr-only"
                    />
                  </label>
                )}
                <p className="mt-2 font-mono text-[0.66rem] text-muted">
                  {afterPhoto ? "Saved to the ticket record" : "After · awaiting photo"}
                </p>
              </div>
            </div>
          </Panel>

          <Panel
            title="Repair checklist"
            subtitle={`${checked.filter(Boolean).length} of ${steps.length} steps marked · personal, not saved to the ticket`}
          >
            <div className="space-y-2.5">
              {steps.map((step, i) => (
                <label
                  key={step}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 text-[0.86rem] transition-colors ${
                    checked[i]
                      ? "border-[#c4ebdc] bg-[#f2fbf7] font-semibold text-ink"
                      : "border-line bg-paper text-muted"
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

          <Panel title="Field note & parts" subtitle="Written straight to the shared ticket timeline">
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
                <button
                  type="button"
                  disabled={pending}
                  onClick={saveNote}
                  className="mt-2 inline-flex h-9 items-center gap-1.5 rounded-full border border-ocean/25 bg-mist px-4 text-[0.78rem] font-bold text-ocean hover:bg-ice disabled:opacity-60"
                >
                  <Icon name="send" size={14} /> {pending ? "Saving…" : "Save field note"}
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-paper p-3.5">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.08em] text-muted">Suggested parts</p>
                  <p className="mt-1 text-[0.86rem] font-bold text-ink">{ticket.parts || "No suggestion yet"}</p>
                </div>
                <div className="rounded-xl border border-line bg-paper p-3.5">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.08em] text-muted">Gemini suggestion</p>
                  <p className="mt-1 text-[0.86rem] font-bold text-ink">
                    {ticket.gemini ? `${ticket.gemini} · ${ticket.confidence}%` : "No suggestion yet"}
                  </p>
                </div>
              </div>
            </div>
          </Panel>
        </div>

        <div className="space-y-5">
          <Panel title="Update status" subtitle="Each step is written to the ticket record">
            <div className="space-y-2.5">
              <button
                type="button"
                disabled={!action || pending || action.to !== "on-site"}
                onClick={advance}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-ocean/25 bg-mist text-[0.84rem] font-bold text-ocean transition-colors hover:bg-ice disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Icon name="mapPin" size={16} /> Arrived on site
              </button>
              <button
                type="button"
                disabled={!action || pending || action.to !== "in-repair"}
                onClick={advance}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-amber text-[0.84rem] font-bold text-[#422800] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Icon name="wrench" size={16} /> Repair started
              </button>
              <button
                type="button"
                disabled={!action || pending || action.to !== "verified"}
                onClick={advance}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-mint text-[0.84rem] font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Icon name="checkCircle" size={16} /> Mark fixed & request verification
              </button>
            </div>
            <p className="mt-4 rounded-xl bg-paper px-3.5 py-2.5 font-mono text-[0.62rem] leading-[1.6] text-muted">
              {status === "verified"
                ? "Repair verified · water flow confirmed at the point"
                : "Only the next step in the workflow is available"}
            </p>
          </Panel>

          <Panel title="Point QR plate" subtitle="Scan to confirm you are at the right water point">
            <div className="flex flex-col items-center gap-3">
              <QrPlate code={point?.qr ?? `PAANI-${ticket.pointId}`} />
              <p className="font-mono text-[0.66rem] text-muted">
                {point ? `${point.id} · ${point.name}` : ticket.pointName}
              </p>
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
