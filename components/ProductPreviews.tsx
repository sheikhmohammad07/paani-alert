"use client";

import { useState } from "react";
import { Icon, type IconName } from "@/components/Icons";
import { DemoNote, StatusPill } from "@/components/ui";

type Tab = "report" | "track" | "insights";

const tabs: { id: Tab; label: string; caption: string; icon: IconName }[] = [
  { id: "report", label: "Report a fault", caption: "QR or map + photo", icon: "camera" },
  { id: "track", label: "Follow the repair", caption: "Assigned to verified", icon: "route" },
  { id: "insights", label: "Manager insights", caption: "What breaks & how long", icon: "chart" },
];

export function ProductPreviews() {
  const [active, setActive] = useState<Tab>("report");

  return (
    <div className="overflow-hidden rounded-[28px] border border-line bg-white shadow-[0_30px_80px_-40px_rgba(4,43,56,0.35)]">
      <div
        className="flex flex-col gap-2 border-b border-line bg-paper p-3 sm:flex-row sm:items-center sm:gap-3 sm:p-4"
        role="tablist"
        aria-label="Product screen previews"
      >
        {tabs.map((tab) => {
          const selected = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(tab.id)}
              className={`flex flex-1 items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
                selected
                  ? "border-ink/15 bg-ink text-white shadow-[0_10px_24px_-14px_rgba(7,58,74,0.7)]"
                  : "border-transparent bg-transparent text-ink hover:border-line hover:bg-white"
              }`}
            >
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${
                  selected ? "bg-sky/18 text-sky" : "bg-mist text-ocean"
                }`}
              >
                <Icon name={tab.icon} size={18} />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[0.9rem] font-bold">{tab.label}</span>
                <span
                  className={`block truncate text-[0.72rem] ${
                    selected ? "text-white/60" : "text-muted"
                  }`}
                >
                  {tab.caption}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="p-4 sm:p-7" role="tabpanel">
        {active === "report" ? <ReportPanel /> : null}
        {active === "track" ? <TrackPanel /> : null}
        {active === "insights" ? <InsightsPanel /> : null}
        <DemoNote className="mt-6 text-right" />
      </div>
    </div>
  );
}

function AppBar({ title, right }: { title: string; right?: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center justify-between border-b border-line pb-4">
      <div className="flex items-center gap-2.5">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-azure text-white">
          <Icon name="droplet" size={16} strokeWidth={2.3} />
        </span>
        <div>
          <p className="font-display text-[0.9rem] font-bold text-ink">{title}</p>
          <p className="font-mono text-[0.62rem] text-muted">Saylani · Gulshan zone</p>
        </div>
      </div>
      {right ?? (
        <span className="rounded-full border border-line bg-paper px-3 py-1 font-mono text-[0.65rem] text-muted">
          WP-1042
        </span>
      )}
    </div>
  );
}

function FaultThumb({ caption }: { caption?: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-line bg-[#dfe9e5]">
      <svg viewBox="0 0 160 120" className="h-full w-full" aria-hidden="true">
        <rect width="160" height="120" fill="#dce8e4" />
        <path d="M0 82h160v38H0z" fill="#c5d6cf" />
        <rect x="52" y="18" width="56" height="84" rx="5" fill="#9ab2ae" />
        <rect x="60" y="28" width="40" height="52" rx="3" fill="#bfd2ce" />
        <rect x="38" y="70" width="84" height="9" rx="4.5" fill="#6d8b8a" />
        <path d="M122 70h20v8h-20z" fill="#6d8b8a" />
        <path d="M141 78c0 9-5 15-5 20a5 5 0 0 0 10 0c0-5-5-11-5-20Z" fill="#56c7f4" />
        <ellipse cx="136" cy="106" rx="20" ry="6" fill="#8fd8f5" opacity="0.85" />
        <circle cx="122" cy="74" r="13" fill="#f06449" opacity="0.22" />
        <path d="M122 66v9" stroke="#c8472e" strokeWidth="3" strokeLinecap="round" />
        <circle cx="122" cy="80" r="2" fill="#c8472e" />
      </svg>
      {caption ? (
        <span className="absolute bottom-2 left-2 rounded-md bg-deep/85 px-2 py-0.5 font-mono text-[0.6rem] text-white">
          {caption}
        </span>
      ) : null}
    </div>
  );
}

const faultOptions = [
  "Leaking pipe",
  "Low pressure",
  "Broken tap",
  "Pump not working",
  "No water",
];

function ReportPanel() {
  const [source, setSource] = useState<"qr" | "map">("qr");
  const [selected, setSelected] = useState<string[]>(["Leaking pipe"]);

  const toggle = (item: string) =>
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );

  return (
    <div>
      <AppBar title="Report a water point fault" />

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-5">
          <div>
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.13em] text-muted">
              01 · Where is the fault?
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setSource("qr")}
                className={`flex items-center gap-2.5 rounded-xl border p-3 text-left transition-colors ${
                  source === "qr"
                    ? "border-azure bg-ice text-ink"
                    : "border-line bg-white text-muted hover:bg-paper"
                }`}
              >
                <Icon name="qr" size={20} className={source === "qr" ? "text-azure" : ""} />
                <span className="text-[0.82rem] font-bold">Scan QR code</span>
              </button>
              <button
                type="button"
                onClick={() => setSource("map")}
                className={`flex items-center gap-2.5 rounded-xl border p-3 text-left transition-colors ${
                  source === "map"
                    ? "border-azure bg-ice text-ink"
                    : "border-line bg-white text-muted hover:bg-paper"
                }`}
              >
                <Icon name="mapPin" size={20} className={source === "map" ? "text-azure" : ""} />
                <span className="text-[0.82rem] font-bold">Pick on map</span>
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-paper p-4">
            {source === "qr" ? (
              <div className="flex items-center gap-4">
                <div className="grid h-24 w-24 shrink-0 place-items-center rounded-xl border border-line bg-white text-ink">
                  <Icon name="qr" size={58} strokeWidth={1.4} />
                </div>
                <div>
                  <StatusPill tone="done">Point identified</StatusPill>
                  <p className="mt-2 font-display text-[1rem] font-bold text-ink">WP-1042</p>
                  <p className="mt-0.5 text-[0.8rem] text-muted">
                    Gulshan-e-Iqbal, Block 7 · Hand pump
                  </p>
                  <p className="mt-2 font-mono text-[0.65rem] text-ocean">
                    QR scanned · 2 seconds
                  </p>
                </div>
              </div>
            ) : (
              <div className="relative h-[128px] overflow-hidden rounded-xl border border-line bg-[#eef5f1] paper-dots">
                <svg viewBox="0 0 360 128" className="absolute inset-0 h-full w-full" aria-hidden="true">
                  <path d="M0 64h360M180 0v128" stroke="#fff" strokeWidth="12" />
                  <path d="M0 100c80-18 150 20 220 0s100-12 140-4" stroke="#bde6f7" strokeWidth="14" fill="none" />
                </svg>
                <span className="absolute left-[48%] top-[42%] flex items-center gap-1 rounded-full border-2 border-white bg-coral px-2 py-1 font-mono text-[0.6rem] font-bold text-white shadow">
                  <Icon name="droplet" size={11} /> WP-1042
                </span>
                <span className="absolute bottom-2 left-2 rounded-md bg-white/90 px-2 py-1 font-mono text-[0.6rem] text-ink">
                  Tap nearest water point to report
                </span>
              </div>
            )}
          </div>

          <div>
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.13em] text-muted">
              02 · What went wrong?
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {faultOptions.map((item) => {
                const isSelected = selected.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggle(item)}
                    className={`rounded-full border px-3 py-1.5 text-[0.78rem] font-semibold transition-colors ${
                      isSelected
                        ? "border-[#f9d4ca] bg-[#fff0ec] text-[#c8472e]"
                        : "border-line bg-white text-ink/75 hover:border-ink/30"
                    }`}
                  >
                    {isSelected ? "✓ " : ""}
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.13em] text-muted">
              03 · Add a photo
            </p>
            <div className="mt-3 grid grid-cols-[1.25fr_0.75fr] gap-3">
              <div className="h-[150px]">
                <FaultThumb caption="IMG_2041.jpg · 1.2 MB" />
              </div>
              <div className="flex h-[150px] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-ocean/25 bg-ice text-center text-muted">
                <Icon name="camera" size={24} className="text-ocean" />
                <span className="text-[0.75rem] font-semibold">Add another</span>
                <span className="font-mono text-[0.6rem]">optional</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-sky/35 bg-[#eef9fe] p-4">
            <div className="flex items-start gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-azure text-white">
                <Icon name="sparkles" size={16} />
              </span>
              <div>
                <p className="text-[0.78rem] font-bold text-ink">
                  Gemini photo read · suggested fault
                </p>
                <p className="mt-1 text-[0.8rem] leading-[1.55] text-ink/80">
                  Visible water spray at the outlet valve with pressure loss. Likely a{" "}
                  <strong className="font-bold text-ink">damaged valve assembly</strong>, not a
                  main-line burst. Recommended: valve replacement kit.
                </p>
                <p className="mt-2 font-mono text-[0.62rem] text-ocean">
                  Suggestion only · coordinator confirms before assigning
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-ink px-4 py-3 text-white">
            <span className="text-[0.82rem] font-semibold">Ticket auto-assigned to zone coordinator</span>
            <span className="inline-flex items-center gap-1.5 text-[0.8rem] font-bold text-sky">
              Submit report <Icon name="arrowRight" size={15} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const timeline = [
  {
    title: "Fault reported",
    detail: "QR scan at WP-1042 · photo attached",
    time: "09:18",
    state: "done" as const,
    icon: "qr" as IconName,
  },
  {
    title: "Gemini suggested likely fault",
    detail: "Damaged valve assembly · 82% match",
    time: "09:18",
    state: "done" as const,
    icon: "sparkles" as IconName,
  },
  {
    title: "Repair assigned",
    detail: "R. Ahmed · Gulshan maintenance team",
    time: "09:26",
    state: "done" as const,
    icon: "users" as IconName,
  },
  {
    title: "Technician on site",
    detail: "Parts checked, replacement in progress",
    time: "11:04",
    state: "current" as const,
    icon: "wrench" as IconName,
  },
  {
    title: "Fix verified & closed",
    detail: "Flow confirmed with after-photo",
    time: "Pending",
    state: "pending" as const,
    icon: "checkCircle" as IconName,
  },
];

function TrackPanel() {
  return (
    <div>
      <AppBar
        title="Repair ticket · PA-2481"
        right={<StatusPill tone="progress">In repair · 2h 12m open</StatusPill>}
      />

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-paper px-4 py-3">
            <div>
              <p className="font-display text-[0.95rem] font-bold text-ink">
                WP-1042 · Gulshan-e-Iqbal, Block 7
              </p>
              <p className="font-mono text-[0.65rem] text-muted">
                Hand pump · Leaking pipe · Assigned to Gulshan team
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono text-[0.62rem] uppercase tracking-wider text-muted">
                Target fix time
              </p>
              <p className="font-display text-[0.95rem] font-bold text-ocean">4 hours</p>
            </div>
          </div>

          <ol className="relative space-y-0 pl-2">
            {timeline.map((step, index) => (
              <li key={step.title} className="relative flex gap-4 pb-5 last:pb-0">
                {index !== timeline.length - 1 ? (
                  <span
                    className={`absolute left-[15px] top-8 h-[calc(100%-16px)] w-[2px] ${
                      step.state === "done" ? "bg-mint/45" : "bg-line"
                    }`}
                  />
                ) : null}
                <span
                  className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 ${
                    step.state === "done"
                      ? "border-mint bg-mint text-white"
                      : step.state === "current"
                        ? "border-amber bg-amber/15 text-[#a86a05]"
                        : "border-line bg-white text-muted"
                  }`}
                >
                  <Icon name={step.icon} size={15} />
                </span>
                <div className="flex-1 pt-0.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p
                      className={`text-[0.86rem] font-bold ${
                        step.state === "pending" ? "text-muted" : "text-ink"
                      }`}
                    >
                      {step.title}
                    </p>
                    <span className="font-mono text-[0.65rem] text-muted">{step.time}</span>
                  </div>
                  <p className="mt-0.5 text-[0.78rem] text-muted">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-line bg-paper p-4">
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.13em] text-muted">
              Assigned technician
            </p>
            <div className="mt-3 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-ocean font-display text-[0.85rem] font-bold text-white">
                RA
              </span>
              <div>
                <p className="font-display text-[0.92rem] font-bold text-ink">Rafiq Ahmed</p>
                <p className="text-[0.76rem] text-muted">Gulshan maintenance · On site</p>
              </div>
              <span className="ml-auto h-2.5 w-2.5 rounded-full bg-amber" />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-line pt-3 text-center">
              <div>
                <p className="font-mono text-[0.62rem] text-muted">Jobs today</p>
                <p className="font-display text-[1rem] font-bold text-ink">6</p>
              </div>
              <div>
                <p className="font-mono text-[0.62rem] text-muted">Avg. fix time</p>
                <p className="font-display text-[1rem] font-bold text-ink">3.8h</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-white p-4">
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.13em] text-muted">
              Photo evidence
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <div className="h-[100px]">
                  <FaultThumb caption="Before · 09:18" />
                </div>
              </div>
              <div className="flex h-[100px] flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-line bg-paper text-center text-muted">
                <Icon name="camera" size={20} />
                <span className="text-[0.72rem] font-semibold">After photo</span>
                <span className="font-mono text-[0.6rem]">on completion</span>
              </div>
            </div>
            <p className="mt-3 text-[0.76rem] leading-[1.55] text-muted">
              Reporter and coordinator both get a notification when the fix is verified.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const breakdown = [
  { label: "Valve / tap leak", count: 14, color: "bg-coral", pct: 37 },
  { label: "Low pressure", count: 9, color: "bg-amber", pct: 24 },
  { label: "Pump fault", count: 7, color: "bg-azure", pct: 18 },
  { label: "Pipe burst", count: 5, color: "bg-ocean", pct: 13 },
  { label: "Other", count: 3, color: "bg-mint", pct: 8 },
];

const kpis = [
  { label: "Open faults", value: "4", note: "1 in repair · 3 assigned", tone: "text-coral" },
  { label: "Median time to fix", value: "6.4h", note: "↓ 2.1h vs last month", tone: "text-ink" },
  { label: "Verified repairs", value: "34", note: "94% with after-photo", tone: "text-mint" },
  { label: "Points online", value: "96%", note: "138 of 144 points", tone: "text-ocean" },
];

function InsightsPanel() {
  return (
    <div>
      <AppBar
        title="Manager overview · last 30 days"
        right={<StatusPill tone="neutral">All zones</StatusPill>}
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="rounded-2xl border border-line bg-paper p-4">
            <p className="text-[0.72rem] font-semibold text-muted">{kpi.label}</p>
            <p className={`mt-2 font-display text-[1.8rem] font-bold leading-none ${kpi.tone}`}>
              {kpi.value}
            </p>
            <p className="mt-2 font-mono text-[0.62rem] text-muted">{kpi.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-2xl border border-line bg-white p-4">
          <div className="flex items-baseline justify-between">
            <h4 className="font-display text-[0.95rem] font-bold text-ink">What breaks most</h4>
            <span className="font-mono text-[0.62rem] text-muted">38 reports</span>
          </div>
          <div className="mt-4 space-y-3">
            {breakdown.map((row) => (
              <div key={row.label}>
                <div className="flex items-center justify-between text-[0.76rem]">
                  <span className="font-semibold text-ink">{row.label}</span>
                  <span className="font-mono text-muted">{row.count}</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-cream">
                  <div className={`h-full rounded-full ${row.color}`} style={{ width: `${row.pct * 2.2}%` }} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 border-t border-line pt-3 text-[0.75rem] text-muted">
            Most faults come from aging valves — a clear target for preventive replacement.
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-white p-4">
          <div className="flex items-baseline justify-between">
            <h4 className="font-display text-[0.95rem] font-bold text-ink">Repair time trend</h4>
            <span className="font-mono text-[0.62rem] text-muted">Median hours / week</span>
          </div>
          <svg viewBox="0 0 320 150" className="mt-4 h-[150px] w-full" aria-hidden="true">
            <g stroke="#e3e8e5" strokeWidth="1">
              <path d="M0 30h320M0 70h320M0 110h320" />
            </g>
            <g fill="#7d949c" fontSize="9" fontFamily="monospace">
              <text x="2" y="24">12h</text>
              <text x="2" y="64">8h</text>
              <text x="2" y="104">4h</text>
              <text x="2" y="144">0h</text>
            </g>
            <path
              d="M32 46 L86 58 L140 38 L194 72 L248 88 L302 98 L302 130 L32 130 Z"
              fill="#e8f4f7"
            />
            <path
              d="M32 46 L86 58 L140 38 L194 72 L248 88 L302 98"
              fill="none"
              stroke="#0b9fe0"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {[
              [32, 46],
              [86, 58],
              [140, 38],
              [194, 72],
              [248, 88],
              [302, 98],
            ].map(([cx, cy]) => (
              <circle key={cx} cx={cx} cy={cy} r="4" fill="#fff" stroke="#0b9fe0" strokeWidth="2.5" />
            ))}
          </svg>
          <div className="mt-1 flex justify-between font-mono text-[0.62rem] text-muted">
            <span>W1</span><span>W2</span><span>W3</span><span>W4</span><span>W5</span><span>W6</span>
          </div>
          <p className="mt-3 border-t border-line pt-3 text-[0.75rem] text-muted">
            Faster assignment is cutting the time a water point stays down.
          </p>
        </div>
      </div>
    </div>
  );
}
