"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { PageHeader, Panel, FaultPhoto, QrPlate, PointStatusBadge } from "@/components/app/AppPrimitives";
import { waterPoints } from "@/lib/mock-data";

const faults = [
  "Leaking pipe",
  "Low pressure",
  "Pump not working",
  "Broken tap",
  "No water",
  "Dirty water",
];

const mapPins = [
  { id: "WP-1042", x: 72, y: 68, label: "Gulshan · Block 7" },
  { id: "WP-1018", x: 28, y: 132, label: "Lyari · Baghdadi" },
  { id: "WP-1039", x: 118, y: 164, label: "Korangi · Sector 9" },
  { id: "WP-1022", x: 168, y: 118, label: "Malir · Sector 8" },
];

export default function ReportFaultPage() {
  const [mode, setMode] = useState<"qr" | "map">("qr");
  const [selected, setSelected] = useState(waterPoints[0]);
  const [photoName, setPhotoName] = useState<string | null>(null);
  const [fault, setFault] = useState("Leaking pipe");
  const [description, setDescription] = useState("");
  const [name, setName] = useState("Sadia Noor");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setPhotoName(file.name);
  };

  if (submitted) {
    return (
      <div className="space-y-7">
        <PageHeader
          eyebrow="Report submitted · UI preview"
          title="Your fault report is in"
          description="A coordinator reviews the photo and assigns a technician. Follow the ticket until water flows again."
        />
        <div className="mx-auto max-w-2xl rounded-[24px] border border-[#c4ebdc] bg-white p-8 text-center shadow-[0_24px_60px_-40px_rgba(4,43,56,0.4)]">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-mint text-white">
            <Icon name="checkCircle" size={32} />
          </span>
          <p className="mt-6 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ocean">
            Demo ticket ID
          </p>
          <h2 className="mt-2 font-display text-[2.4rem] font-bold text-ink">PA-2482</h2>
          <p className="mt-3 text-[0.9rem] leading-[1.7] text-muted">
            You reported <strong className="font-bold text-ink">{fault}</strong> at{" "}
            <strong className="font-bold text-ink">{selected.id} · {selected.name}</strong>.
            This is a UI-only preview — no report was stored or sent anywhere.
          </p>

          <div className="mt-6 grid gap-3 text-left sm:grid-cols-2">
            <div className="rounded-xl border border-line bg-paper p-4">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.08em] text-muted">Gemini preview</p>
              <p className="mt-1.5 text-[0.86rem] font-bold text-ink">Damaged valve assembly · 82%</p>
            </div>
            <div className="rounded-xl border border-line bg-paper p-4">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.08em] text-muted">Target response</p>
              <p className="mt-1.5 text-[0.86rem] font-bold text-ink">4 hours · High priority</p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href={`/app/track?ticket=PA-2482`}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-coral px-6 text-[0.9rem] font-bold text-white hover:bg-[#e25438]"
            >
              Track this report <Icon name="arrowRight" size={16} />
            </Link>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-white px-6 text-[0.9rem] font-bold text-ink hover:bg-mist"
            >
              Submit another
            </button>
          </div>
          <button
            type="button"
            onClick={() => setCopied(true)}
            className="mt-5 inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-ocean hover:text-ink"
          >
            <Icon name={copied ? "check" : "clipboard"} size={13} />
            {copied ? "Ticket ID copied (preview)" : "Copy ticket ID"}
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
            UI preview · no report is sent
          </span>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-5">
          <Panel title="1 · Find the water point" subtitle="Choose how you want to identify the tap or hand pump">
            <div className="inline-flex rounded-full border border-line bg-paper p-1">
              {([
                { id: "qr", label: "Scan QR plate", icon: "qr" as const },
                { id: "map", label: "Pick on map", icon: "mapPin" as const },
              ]).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id as "qr" | "map")}
                  className={`inline-flex h-9 items-center gap-2 rounded-full px-4 text-[0.82rem] font-bold transition-colors ${
                    mode === m.id ? "bg-ink text-white" : "text-muted hover:text-ink"
                  }`}
                >
                  <Icon name={m.icon} size={15} /> {m.label}
                </button>
              ))}
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-[auto_1fr] md:items-center">
              {mode === "qr" ? (
                <>
                  <QrPlate code={selected.qr} />
                  <div>
                    <p className="text-[0.88rem] font-bold text-ink">
                      Point {selected.id} · {selected.name}
                    </p>
                    <p className="mt-1 text-[0.82rem] text-muted">
                      {selected.zone} · {selected.type} · Last checked {selected.lastCheck}
                    </p>
                    <div className="mt-2.5"><PointStatusBadge status={selected.status} /></div>
                    <button
                      type="button"
                      onClick={() => {
                        const next = waterPoints[(waterPoints.findIndex((p) => p.id === selected.id) + 1) % waterPoints.length];
                        setSelected(next);
                      }}
                      className="mt-4 inline-flex h-10 items-center gap-2 rounded-full border border-ocean/25 bg-mist px-4 text-[0.8rem] font-bold text-ocean hover:bg-ice"
                    >
                      <Icon name="qr" size={15} /> Simulate another QR scan
                    </button>
                  </div>
                </>
              ) : (
                <div className="md:col-span-2">
                  <div className="relative overflow-hidden rounded-2xl border border-line bg-[#e6f2ef]">
                    <svg viewBox="0 0 220 200" className="h-56 w-full" aria-hidden="true">
                      <rect width="220" height="200" fill="#eaf3f0" />
                      <path d="M0 40c40-14 70 8 110-4s70-18 110 2v162H0Z" fill="#d9eae5" />
                      <path d="M0 128c55-20 95 14 145-2s50-12 75 4v70H0Z" fill="#cde1dc" />
                      <path d="M18 18 196 182M30 184 206 26" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.75" />
                      <path d="M108 0v200M0 100h220" stroke="#fff" strokeWidth="3" opacity="0.45" />
                    </svg>
                    {mapPins.map((pin) => {
                      const active = selected.id === pin.id;
                      return (
                        <button
                          key={pin.id}
                          type="button"
                          onClick={() => setSelected(waterPoints.find((p) => p.id === pin.id) ?? waterPoints[0])}
                          style={{ left: `${(pin.x / 220) * 100}%`, top: `${(pin.y / 200) * 100}%` }}
                          className={`absolute -translate-x-1/2 -translate-y-full transition-transform hover:scale-110 ${
                            active ? "z-10 scale-110" : ""
                          }`}
                          aria-label={`Select ${pin.id}`}
                        >
                          <span
                            className={`grid h-9 w-9 place-items-center rounded-full border-2 border-white shadow-md ${
                              active ? "bg-coral text-white" : "bg-ink text-sky"
                            }`}
                          >
                            <Icon name="droplet" size={17} />
                          </span>
                        </button>
                      );
                    })}
                    <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 font-mono text-[0.62rem] text-muted">
                      Karachi · illustrative map pins
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {mapPins.map((pin) => (
                      <button
                        key={pin.id}
                        type="button"
                        onClick={() => setSelected(waterPoints.find((p) => p.id === pin.id) ?? waterPoints[0])}
                        className={`rounded-full border px-3 py-1.5 font-mono text-[0.68rem] font-bold transition-colors ${
                          selected.id === pin.id
                            ? "border-ink bg-ink text-white"
                            : "border-line bg-white text-muted hover:text-ink"
                        }`}
                      >
                        {pin.id} · {pin.label}
                      </button>
                    ))}
                  </div>
                  <p className="mt-3 text-[0.84rem] font-bold text-ink">
                    Selected: {selected.id} · {selected.name}
                  </p>
                </div>
              )}
            </div>
          </Panel>

          <Panel title="2 · Attach a photo" subtitle="A clear photo helps Gemini and the coordinator prepare the right parts">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="h-40 overflow-hidden rounded-xl border border-line">
                <FaultPhoto />
              </div>
              <label className="flex h-40 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-ocean/30 bg-mist/40 p-4 text-center transition-colors hover:bg-ice">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-ocean">
                  <Icon name="camera" size={20} />
                </span>
                <span className="mt-2.5 text-[0.86rem] font-bold text-ink">
                  {photoName ? "Photo selected (preview)" : "Take or upload a photo"}
                </span>
                <span className="mt-1 max-w-full truncate font-mono text-[0.64rem] text-muted">
                  {photoName ?? "JPG or PNG · UI preview only"}
                </span>
                <input type="file" accept="image/*" onChange={handlePhoto} className="sr-only" />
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
          <Panel title="Gemini fault suggestion" subtitle="Bonus preview · reads your photo before triage">
            <div className="rounded-xl border border-sky/30 bg-ice p-4">
              <p className="flex items-center gap-2 text-[0.82rem] font-bold text-ocean">
                <Icon name="sparkles" size={16} /> Likely: Damaged valve assembly
              </p>
              <div className="mt-3 flex items-center gap-3">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white">
                  <div className="h-full rounded-full bg-azure" style={{ width: "82%" }} />
                </div>
                <span className="font-mono text-[0.72rem] font-bold text-ocean">82%</span>
              </div>
              <p className="mt-3 text-[0.8rem] leading-[1.6] text-ink">
                Suggested parts: <strong className="font-bold">Outlet valve + seal</strong>.
                A coordinator confirms this before assigning a technician.
              </p>
            </div>
            <p className="mt-3 font-mono text-[0.62rem] text-muted/70">
              Illustrative suggestion · no image analysis is performed
            </p>
          </Panel>

          <Panel title="4 · Your details" subtitle="So the coordinator can reach you if needed">
            <div className="space-y-4">
              <div>
                <label htmlFor="rep-name" className="block text-[0.8rem] font-bold text-ink">Name</label>
                <input
                  id="rep-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-[0.86rem] outline-none focus:border-azure"
                />
              </div>
              <div>
                <label htmlFor="rep-phone" className="block text-[0.8rem] font-bold text-ink">Phone (optional)</label>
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
                type="button"
                onClick={() => setSubmitted(true)}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-coral text-[0.92rem] font-bold text-white transition-colors hover:bg-[#e25438]"
              >
                Submit fault report (preview) <Icon name="arrowRight" size={16} />
              </button>
              <p className="text-center font-mono text-[0.62rem] text-muted/70">
                No backend connected · nothing is stored
              </p>
            </div>
          </Panel>

          <Panel title="Follow it after reporting" subtitle="Track status without signing in">
            <Link
              href="/app/track"
              className="flex items-center justify-between rounded-xl border border-line bg-paper px-4 py-3 text-[0.84rem] font-bold text-ink hover:bg-mist"
            >
              Track a report by ID <Icon name="arrowUpRight" size={16} className="text-ocean" />
            </Link>
          </Panel>
        </div>
      </div>
    </div>
  );
}
