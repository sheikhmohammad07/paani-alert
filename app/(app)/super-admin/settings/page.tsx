"use client";

import { useState } from "react";
import { Icon, type IconName } from "@/components/Icons";
import { PageHeader, Panel } from "@/components/app/AppPrimitives";

const toggles: { key: string; title: string; body: string; icon: IconName; defaultOn: boolean }[] = [
  { key: "gemini", title: "Gemini photo triage", body: "Read attached photos and suggest the likely fault to coordinators before assignment.", icon: "sparkles", defaultOn: true },
  { key: "public", title: "Public report status", body: "Let reporters follow ticket status by ID without signing in.", icon: "globe", defaultOn: true },
  { key: "qr", title: "Require QR or map pin", body: "Every new report must reference a registered water point.", icon: "qr", defaultOn: true },
  { key: "after", title: "Require after-photo", body: "Technicians attach a photo of the repaired point before a ticket closes.", icon: "camera", defaultOn: true },
  { key: "offline", title: "Offline queue for field crews", body: "Allow technicians to capture updates without signal and sync later.", icon: "cloudRain", defaultOn: false },
];

export default function PlatformSettingsPage() {
  const [values, setValues] = useState<Record<string, boolean>>(
    Object.fromEntries(toggles.map((t) => [t.key, t.defaultOn]))
  );
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Super Admin · Configuration"
        title="Platform settings"
        description="Global defaults for reporting, triage, verification, and role permissions across every organisation."
        actions={
          <button
            type="button"
            onClick={() => {
              setSaved(true);
              setTimeout(() => setSaved(false), 2500);
            }}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-[0.85rem] font-bold text-white hover:bg-ocean"
          >
            Preview save <Icon name="check" size={15} />
          </button>
        }
      />
      {saved ? (
        <p className="rounded-xl border border-[#c4ebdc] bg-[#f2fbf7] px-4 py-3 text-[0.84rem] font-semibold text-[#0f7c5b]">
          UI preview only — no settings were saved to a server.
        </p>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-[1.3fr_0.7fr]">
        <Panel title="Workflow controls" subtitle="Applies to all organisations unless overridden">
          <div className="divide-y divide-line">
            {toggles.map((t) => {
              const on = values[t.key];
              return (
                <div key={t.key} className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
                  <div className="flex gap-3.5">
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${on ? "bg-mist text-ocean" : "bg-cream text-muted"}`}>
                      <Icon name={t.icon} size={18} />
                    </span>
                    <div>
                      <p className="text-[0.9rem] font-bold text-ink">{t.title}</p>
                      <p className="mt-1 text-[0.82rem] leading-[1.6] text-muted">{t.body}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={on}
                    aria-label={t.title}
                    onClick={() => setValues((v) => ({ ...v, [t.key]: !v[t.key] }))}
                    className={`relative mt-1 h-6 w-11 shrink-0 rounded-full transition-colors ${on ? "bg-azure" : "bg-line"}`}
                  >
                    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? "left-[22px]" : "left-0.5"}`} />
                  </button>
                </div>
              );
            })}
          </div>
        </Panel>

        <div className="space-y-5">
          <Panel title="Default repair targets" subtitle="Used when an organisation has no custom SLA">
            <div className="space-y-3">
              {[
                { priority: "High priority", hours: "4 hours" },
                { priority: "Medium priority", hours: "6 hours" },
                { priority: "Low priority", hours: "8 hours" },
              ].map((sla) => (
                <div key={sla.priority} className="flex items-center justify-between rounded-xl border border-line bg-paper px-4 py-3">
                  <span className="text-[0.84rem] font-semibold text-ink">{sla.priority}</span>
                  <span className="font-mono text-[0.78rem] font-bold text-ocean">{sla.hours}</span>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Role permissions" subtitle="What each role can do">
            <div className="space-y-3 text-[0.8rem]">
              {[
                { role: "Super Admin", access: "All organisations, users, settings" },
                { role: "Programme Manager", access: "Insights, tickets, water points" },
                { role: "Zone Coordinator", access: "Triage, assign, verify repairs" },
                { role: "Field Technician", access: "Assigned jobs, field updates" },
                { role: "Reporter / Public", access: "Submit report, track own ticket" },
              ].map((r) => (
                <div key={r.role} className="border-b border-line pb-2.5 last:border-0 last:pb-0">
                  <p className="font-bold text-ink">{r.role}</p>
                  <p className="mt-0.5 text-muted">{r.access}</p>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
