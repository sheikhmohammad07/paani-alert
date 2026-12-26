"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { PageHeader, Panel, DataTable, PointStatusBadge, QrPlate } from "@/components/app/AppPrimitives";
import { waterPoints } from "@/lib/mock-data";

const zoneFilters = ["All zones", ...Array.from(new Set(waterPoints.map((p) => p.zone)))];

const mapCoords: Record<string, [number, number]> = {
  "WP-1042": [300, 88],
  "WP-1018": [110, 150],
  "WP-1039": [230, 210],
  "WP-1004": [95, 78],
  "WP-1031": [150, 215],
  "WP-1022": [382, 178],
  "WP-1009": [268, 60],
  "WP-1050": [340, 235],
};

export default function WaterPointsPage() {
  const [view, setView] = useState<"map" | "list">("list");
  const [zone, setZone] = useState("All zones");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(waterPoints[0].id);

  const rows = waterPoints.filter((p) => {
    const matchZone = zone === "All zones" || p.zone === zone;
    const matchQuery = `${p.id} ${p.name} ${p.zone} ${p.status}`.toLowerCase().includes(query.toLowerCase());
    return matchZone && matchQuery;
  });
  const selected = waterPoints.find((p) => p.id === selectedId) ?? waterPoints[0];

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Shared workspace · Registry"
        title="Water points"
        description="Every QR-tagged tap and hand pump, its current flow state, repair history, and printable QR plate."
        actions={
          <div className="inline-flex rounded-full border border-line bg-white p-1">
            {([
              { id: "list", label: "List", icon: "layers" as const },
              { id: "map", label: "Map", icon: "mapPin" as const },
            ]).map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setView(v.id as "map" | "list")}
                className={`inline-flex h-9 items-center gap-2 rounded-full px-4 text-[0.82rem] font-bold transition-colors ${
                  view === v.id ? "bg-ink text-white" : "text-muted hover:text-ink"
                }`}
              >
                <Icon name={v.icon} size={15} /> {v.label}
              </button>
            ))}
          </div>
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2">
          <Icon name="search" size={15} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ID, zone, or status"
            aria-label="Search water points"
            className="w-56 bg-transparent text-[0.82rem] outline-none"
          />
        </div>
        <select
          value={zone}
          onChange={(e) => setZone(e.target.value)}
          aria-label="Filter by zone"
          className="h-10 rounded-xl border border-line bg-white px-3 text-[0.82rem] font-semibold text-ink outline-none"
        >
          {zoneFilters.map((z) => <option key={z}>{z}</option>)}
        </select>
        <span className="ml-auto font-mono text-[0.68rem] text-muted">
          {rows.length} of {waterPoints.length} demo points
        </span>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
        <Panel
          title={view === "list" ? `Point registry (${rows.length})` : "Point map"}
          subtitle={view === "list" ? "Select a row to preview its QR plate" : "Click a pin to preview its QR plate"}
          padded={false}
        >
          {view === "list" ? (
            <DataTable
              headers={["Point", "Zone / Name", "Type", "Last check", "Repairs", "Status"]}
              rows={rows.map((p) => [
                <button
                  key="id"
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  className={`font-mono font-bold hover:underline ${selectedId === p.id ? "text-coral" : "text-ocean"}`}
                >
                  {p.id}
                </button>,
                <span key="z">
                  <span className="block font-bold">{p.zone}</span>
                  <span className="block text-[0.72rem] text-muted">{p.name}</span>
                </span>,
                <span key="t" className="text-muted">{p.type}</span>,
                <span key="l" className="font-mono text-muted">{p.lastCheck}</span>,
                <span key="r" className="font-mono">{p.repairs}</span>,
                <PointStatusBadge key="s" status={p.status} />,
              ])}
            />
          ) : (
            <div className="relative overflow-hidden bg-[#e7f2ef]">
              <svg viewBox="0 0 460 280" className="h-[340px] w-full" aria-hidden="true">
                <rect width="460" height="280" fill="#eaf3f0" />
                <path d="M0 55c70-22 120 12 190-8s140-20 270 8v225H0Z" fill="#dbeae4" />
                <path d="M0 180c80-26 140 18 225-6s150-14 235 10v96H0Z" fill="#cde2dc" />
                <path d="M40 0 420 280M0 235 460 35" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity="0.8" />
                <path d="M230 0v280M0 140h460" stroke="#fff" strokeWidth="3" opacity="0.45" />
                <circle cx="230" cy="140" r="88" fill="none" stroke="#0e6b7e" strokeOpacity="0.12" strokeWidth="1.5" />
              </svg>
              {waterPoints.filter((p) => rows.some((r) => r.id === p.id)).map((p) => {
                const [x, y] = mapCoords[p.id] ?? [230, 140];
                const active = selectedId === p.id;
                const color = p.status === "Fault" ? "bg-coral" : p.status === "Flowing" ? "bg-mint" : "bg-amber";
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedId(p.id)}
                    style={{ left: `${(x / 460) * 100}%`, top: `${(y / 280) * 100}%` }}
                    className={`absolute flex -translate-x-1/2 -translate-y-full flex-col items-center transition-transform hover:scale-110 ${
                      active ? "z-10 scale-110" : ""
                    }`}
                    aria-label={`Select ${p.id}`}
                  >
                    <span className={`grid h-9 w-9 place-items-center rounded-full border-2 border-white text-white shadow-md ${color}`}>
                      <Icon name="droplet" size={16} />
                    </span>
                    <span className="mt-1 rounded-full bg-white/95 px-2 py-0.5 font-mono text-[0.58rem] font-bold text-ink shadow">
                      {p.id}
                    </span>
                  </button>
                );
              })}
              <div className="absolute bottom-3 left-3 flex flex-wrap gap-3 rounded-full bg-white/90 px-3.5 py-1.5 font-mono text-[0.6rem] text-muted">
                <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-coral" /> Fault</span>
                <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber" /> In repair</span>
                <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-mint" /> Flowing</span>
              </div>
            </div>
          )}
        </Panel>

        <div className="space-y-5">
          <Panel title="QR plate preview" subtitle="Fixed to the physical water point">
            <QrPlate code={selected.qr} />
            <div className="mt-4 rounded-xl bg-paper p-3.5 text-[0.82rem]">
              <p className="font-bold text-ink">{selected.id} · {selected.name}</p>
              <p className="mt-0.5 text-muted">{selected.zone} · {selected.type}</p>
              <div className="mt-2.5 flex items-center justify-between">
                <PointStatusBadge status={selected.status} />
                <span className="font-mono text-[0.64rem] text-muted">{selected.repairs} repairs</span>
              </div>
            </div>
            <Link
              href="/app/report"
              className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-coral text-[0.82rem] font-bold text-white hover:bg-[#e25438]"
            >
              <Icon name="camera" size={15} /> Report a fault here
            </Link>
          </Panel>

          <Panel title="Legend & notes" subtitle="Illustrative registry data">
            <div className="space-y-3 text-[0.82rem] text-muted">
              <p><strong className="font-bold text-ink">Fault</strong> — reported, awaiting assignment</p>
              <p><strong className="font-bold text-ink">In repair / In triage</strong> — work in progress</p>
              <p><strong className="font-bold text-ink">Flowing</strong> — verified or last checked healthy</p>
              <p className="rounded-xl bg-paper p-3 font-mono text-[0.62rem] leading-[1.6]">
                Saylani first · City water services next. Scanning a QR plate opens the Reporter form pre-filled with this point.
              </p>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
