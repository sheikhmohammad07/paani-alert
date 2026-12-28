"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icons";
import { PageHeader, Panel, FaultPhoto, QrPlate, PointStatusBadge } from "@/components/app/AppPrimitives";
import { submitReport, type ReportState } from "@/lib/actions/tickets";
import type { WaterPoint } from "@/lib/mock-data";

const faults = [
  "Leaking pipe",
  "Low pressure",
  "Pump not working",
  "Broken tap",
  "No water",
  "Dirty water",
];

type Mode = "qr" | "map" | "new";

const modes: { id: Mode; label: string; icon: "qr" | "mapPin" | "camera" }[] = [
  { id: "qr", label: "Scan QR plate", icon: "qr" },
  { id: "map", label: "Pick on map", icon: "mapPin" },
  { id: "new", label: "Register new point", icon: "camera" },
];

export function ReportFormView({
  waterPoints,
  geminiEnabled,
}: {
  waterPoints: WaterPoint[];
  geminiEnabled: boolean;
}) {
  const [result, setResult] = useState<ReportState>({});
  const [pending, setPending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();

  const [mode, setMode] = useState<Mode>(waterPoints.length === 0 ? "new" : "qr");
  const [selectedId, setSelectedId] = useState(waterPoints[0]?.id ?? "");
  const [photoName, setPhotoName] = useState<string | null>(null);
  const [fault, setFault] = useState(faults[0]);
  const [description, setDescription] = useState("");
  const [pointName, setPointName] = useState("");
  const [pointZone, setPointZone] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [copied, setCopied] = useState(false);

  const selected = waterPoints.find((p) => p.id === selectedId) ?? waterPoints[0];
  const pointId = mode === "new" ? "" : selected?.id ?? "";

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPending(true);
    setResult({});
    const formData = new FormData(e.currentTarget);
    const response = await submitReport({}, formData);
    setPending(false);
    setResult(response);
    router.refresh();
  };

  const reset = () => {
    setResult({});
    setPhotoName(null);
    setDescription("");
    setPointName("");
    setPointZone("");
    setName("");
    setPhone("");
    setCopied(false);
    formRef.current?.reset();
  };

  const ticketId = result.ticketId ?? null;
  const suggestion = result.suggestion ?? null;

  if (ticketId) {
    return (
      <div className="space-y-7">
        <PageHeader
          eyebrow="Report submitted"
          title="Your fault report is in the queue"
          description="A coordinator reviews the photo and description, then assigns a field technician to the repair."
        />
        <div className="mx-auto max-w-2xl rounded-[24px] border border-[#c4ebdc] bg-white p-8 text-center shadow-[0_24px_60px_-40px_rgba(4,43,56,0.4)]">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-mint text-white">
            <Icon name="checkCircle" size={32} />
          </span>
          <p className="mt-6 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ocean">
            Ticket ID
          </p>
          <h2 className="mt-2 font-display text-[2.4rem] font-bold text-ink">{ticketId}</h2>
          <p className="mt-3 text-[0.9rem] leading-[1.7] text-muted">
            You reported <strong className="font-bold text-ink">{fault}</strong>
            {pointId ? (
              <>
                {" "}
                at{" "}
                <strong className="font-bold text-ink">
                  {pointId} · {selected?.name ?? "your water point"}
                </strong>
              </>
            ) : (
              <>
                {" "}
                at the new point{" "}
                <strong className="font-bold text-ink">
                  {pointName} · {pointZone}
                </strong>
              </>
            )}
            . Keep this ID to follow the repair.
          </p>

          <div className="mt-6 grid gap-3 text-left sm:grid-cols-2">
            <div className="rounded-xl border border-line bg-paper p-4">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.08em] text-muted">
                Gemini suggestion
              </p>
              <p className="mt-1.5 text-[0.86rem] font-bold text-ink">
                {suggestion ?? "No suggestion — a coordinator will confirm the fault"}
              </p>
            </div>
            <div className="rounded-xl border border-line bg-paper p-4">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.08em] text-muted">
                Target response
              </p>
              <p className="mt-1.5 text-[0.86rem] font-bold text-ink">
                {["No water", "Pump not working", "Dirty water"].includes(fault)
                  ? "4 hours (high priority)"
                  : "8 hours"}
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href={`/app/track?ticket=${ticketId}`}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-coral px-6 text-[0.9rem] font-bold text-white hover:bg-[#e25438]"
            >
              Track this report <Icon name="arrowRight" size={16} />
            </Link>
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-white px-6 text-[0.9rem] font-bold text-ink hover:bg-mist"
            >
              Submit another
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(ticketId);
              setCopied(true);
            }}
            className="mt-5 inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-ocean hover:text-ink"
          >
            <Icon name={copied ? "check" : "clipboard"} size={13} />
            {copied ? "Ticket ID copied" : "Copy ticket ID"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Reporter · Public flow"
        title="Report a water point fault"
        description="Scan the QR plate on the tap or pump, or find the point on the map. Add a photo so the team knows what to bring."
        actions={
          <span className="inline-flex h-10 items-center rounded-full border border-line bg-white px-4 font-mono text-[0.7rem] font-semibold text-muted">
            Saved to Neon Postgres
          </span>
        }
      />

      {result.error ? (
        <p className="rounded-xl border border-[#f9d4ca] bg-[#fff0ec] px-4 py-3 text-[0.84rem] font-semibold text-[#c8472e]">
          {result.error}
        </p>
      ) : null}

      <form ref={formRef} onSubmit={submit} className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <input type="hidden" name="category" value={fault} />
        <input type="hidden" name="description" value={description} />
        <input type="hidden" name="pointId" value={pointId} />
        <input type="hidden" name="pointName" value={mode === "new" ? pointName : ""} />
        <input type="hidden" name="pointZone" value={mode === "new" ? pointZone : ""} />
        <input type="hidden" name="reporterName" value={name} />
        <input type="hidden" name="reporterPhone" value={phone} />

        <div className="space-y-5">
          <Panel
            title="1 · Find the water point"
            subtitle="Choose how you want to identify the tap or hand pump"
          >
            <div className="inline-flex flex-wrap rounded-full bg-paper p-1">
              {modes.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`inline-flex h-9 items-center gap-2 rounded-full px-4 text-[0.82rem] font-bold transition-colors ${
                    mode === m.id ? "bg-ink text-white" : "text-muted hover:text-ink"
                  }`}
                >
                  <Icon name={m.icon} size={15} /> {m.label}
                </button>
              ))}
            </div>

            <div className="mt-5">
              {mode === "new" ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="new-point-name"
                      className="block text-[0.8rem] font-bold text-ink"
                    >
                      Point name
                    </label>
                    <input
                      id="new-point-name"
                      value={pointName}
                      onChange={(e) => setPointName(e.target.value)}
                      placeholder="e.g. Bilal Colony main tap"
                      className="mt-1.5 h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-[0.86rem] outline-none focus:border-azure"
                    />
                  </div>
                  <div>
                    <label htmlFor="new-point-zone" className="block text-[0.8rem] font-bold text-ink">
                      Zone
                    </label>
                    <input
                      id="new-point-zone"
                      value={pointZone}
                      onChange={(e) => setPointZone(e.target.value)}
                      placeholder="e.g. North Karachi"
                      className="mt-1.5 h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-[0.86rem] outline-none focus:border-azure"
                    />
                  </div>
                  <p className="font-mono text-[0.64rem] leading-[1.6] text-muted sm:col-span-2">
                    A new QR plate and point ID are issued as soon as you submit.
                  </p>
                </div>
              ) : waterPoints.length === 0 ? (
                <div className="rounded-xl border border-dashed border-line bg-paper px-5 py-10 text-center">
                  <p className="text-[0.9rem] font-bold text-ink">No water points registered yet</p>
                  <p className="mt-1 text-[0.8rem] text-muted">
                    Switch to &ldquo;Register new point&rdquo; to add the first one.
                  </p>
                </div>
              ) : mode === "qr" ? (
                <div className="grid gap-5 md:grid-cols-[auto_1fr] md:items-center">
                  <QrPlate code={selected?.qr ?? "PAANI-POINT"} />
                  <div>
                    <p className="text-[0.88rem] font-bold text-ink">
                      Point {selected?.id} · {selected?.name}
                    </p>
                    <p className="mt-1 text-[0.82rem] text-muted">
                      {selected?.zone} · {selected?.type} · Last checked {selected?.lastCheck}
                    </p>
                    <div className="mt-2.5">
                      <PointStatusBadge status={selected?.status ?? "Unknown"} />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const idx = waterPoints.findIndex((p) => p.id === selected?.id);
                        const next = waterPoints[(idx + 1) % waterPoints.length];
                        setSelectedId(next.id);
                      }}
                      className="mt-4 inline-flex h-10 items-center gap-2 rounded-full border border-ocean/25 bg-mist px-4 text-[0.8rem] font-bold text-ocean hover:bg-ice"
                    >
                      <Icon name="qr" size={15} /> Scan another plate
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="relative overflow-hidden rounded-2xl border border-line bg-[#e6f2ef]">
                    <svg viewBox="0 0 220 200" className="h-56 w-full" aria-hidden="true">
                      <rect width="220" height="200" fill="#eaf3f0" />
                      <path d="M0 40c40-14 70 8 110-4s70-18 110 2v162H0Z" fill="#d9eae5" />
                      <path d="M0 128c55-20 95 14 145-2s50-12 75 4v70H0Z" fill="#cde1dc" />
                      <path
                        d="M18 18 196 182M30 184 206 26"
                        stroke="#fff"
                        strokeWidth="6"
                        strokeLinecap="round"
                        opacity="0.75"
                      />
                      <path d="M108 0v200M0 100h220" stroke="#fff" strokeWidth="3" opacity="0.45" />
                    </svg>
                    <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-2 p-5">
                      {waterPoints.slice(0, 14).map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setSelectedId(p.id)}
                          className={`rounded-full px-3 py-1.5 font-mono text-[0.66rem] font-bold shadow-sm transition-colors ${
                            selectedId === p.id
                              ? "bg-coral text-white"
                              : "bg-white/95 text-ocean hover:bg-white"
                          }`}
                          title={`${p.name} · ${p.zone}`}
                        >
                          {p.id}
                        </button>
                      ))}
                      {waterPoints.length === 0 ? (
                        <p className="rounded-full bg-white/90 px-4 py-2 font-mono text-[0.72rem] font-semibold text-muted shadow-sm">
                          No points on the map yet
                        </p>
                      ) : null}
                    </div>
                  </div>
                  <p className="mt-3 text-[0.84rem] text-muted">
                    {selected
                      ? `Selected ${selected.id} · ${selected.name} (${selected.zone}).`
                      : "Select a point pin to attach your report."}
                  </p>
                </div>
              )}
            </div>
          </Panel>

          <Panel
            title="2 · Attach a photo"
            subtitle="A clear photo helps the coordinator prepare the right parts"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="h-40 overflow-hidden rounded-xl border border-line">
                <FaultPhoto />
              </div>
              <label className="flex h-40 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-ocean/30 bg-mist/40 p-4 text-center transition-colors hover:bg-ice">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-ocean">
                  <Icon name="camera" size={20} />
                </span>
                <span className="mt-2.5 text-[0.86rem] font-bold text-ink">
                  {photoName ? "Photo attached" : "Take or upload a photo"}
                </span>
                <span className="mt-1 max-w-full truncate font-mono text-[0.64rem] text-muted">
                  {photoName ?? "JPG or PNG · max 8 MB"}
                </span>
                <input
                  type="file"
                  name="photo"
                  accept="image/*"
                  onChange={(e) => setPhotoName(e.target.files?.[0]?.name ?? null)}
                  className="sr-only"
                />
              </label>
            </div>
          </Panel>

          <Panel title="3 · What is wrong?" subtitle="Pick the closest fault and add any detail that helps">
            <div className="flex flex-wrap gap-2">
              {faults.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFault(f)}
                  className={`rounded-full border px-4 py-2 text-[0.82rem] font-bold transition-colors ${
                    fault === f
                      ? "border-coral bg-coral text-white"
                      : "border-line bg-white text-muted hover:border-coral/40 hover:text-ink"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <label htmlFor="report-desc" className="mt-5 block text-[0.8rem] font-bold text-ink">
              Describe the problem
            </label>
            <textarea
              id="report-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Water spurting near the main tap since morning."
              className="mt-1.5 w-full rounded-xl border border-line bg-paper p-3 text-[0.84rem] outline-none focus:border-azure"
            />
          </Panel>
        </div>

        <div className="space-y-5">
          <Panel
            title="Gemini fault suggestion"
            subtitle={geminiEnabled ? "Reads your photo before triage" : "Optional · add a key to enable"}
          >
            <div className="rounded-xl border border-sky/30 bg-ice p-4">
              <p className="flex items-center gap-2 text-[0.82rem] font-bold text-ocean">
                <Icon name="sparkles" size={16} />
                {geminiEnabled
                  ? photoName
                    ? "Ready to analyze"
                    : "Attach a photo to analyze"
                  : "Not configured"}
              </p>
              <p className="mt-3 text-[0.8rem] leading-[1.6] text-ink">
                {geminiEnabled
                  ? "On submit, Gemini suggests the likely fault and the parts to bring from your photo."
                  : "Set GEMINI_API_KEY to get a photo-based fault suggestion on every report."}
              </p>
            </div>
            <p className="mt-3 font-mono text-[0.62rem] text-muted/70">
              {geminiEnabled
                ? "Suggestions are stored on the ticket for the coordinator"
                : "Reports work fully without it"}
            </p>
          </Panel>

          <Panel title="4 · Your details" subtitle="So the coordinator can reach you if needed">
            <div className="space-y-4">
              <div>
                <label htmlFor="rep-name" className="block text-[0.8rem] font-bold text-ink">
                  Name
                </label>
                <input
                  id="rep-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-[0.86rem] outline-none focus:border-azure"
                />
              </div>
              <div>
                <label htmlFor="rep-phone" className="block text-[0.8rem] font-bold text-ink">
                  Phone (optional)
                </label>
                <input
                  id="rep-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 300 000 0000"
                  className="mt-1.5 h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-[0.86rem] outline-none focus:border-azure"
                />
              </div>
              <button
                type="submit"
                disabled={pending}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-coral text-[0.92rem] font-bold text-white transition-colors hover:bg-[#e25438] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {pending ? "Submitting report…" : "Submit fault report"}
                <Icon name="arrowRight" size={16} />
              </button>
              <p className="text-center font-mono text-[0.62rem] text-muted/70">
                Stored in Neon Postgres · photo to Cloudinary
              </p>
            </div>
          </Panel>

          <Panel title="Follow it after reporting" subtitle="Look up any ticket from your workspace">
            <Link
              href="/app/track"
              className="flex items-center justify-between rounded-xl border border-line bg-paper px-4 py-3 text-[0.84rem] font-bold text-ink hover:bg-mist"
            >
              Track a report by ID <Icon name="arrowUpRight" size={16} className="text-ocean" />
            </Link>
          </Panel>
        </div>
      </form>
    </div>
  );
}
