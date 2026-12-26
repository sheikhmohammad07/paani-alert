"use client";

import { useState } from "react";
import { Icon, type IconName } from "@/components/Icons";
import { PageHeader, Panel, Avatar } from "@/components/app/AppPrimitives";
import { getRole, roles, type RoleId } from "@/lib/mock-data";

const prefs: { key: string; label: string; body: string; icon: IconName; initial: boolean }[] = [
  { key: "sms", label: "SMS alerts for high-priority faults", body: "Get a text when a high-priority report arrives in your zone.", icon: "bell", initial: true },
  { key: "digest", label: "Daily repair summary", body: "A single morning digest of open tickets and median repair times.", icon: "clipboard", initial: false },
  { key: "photos", label: "Show before & after photos in list", body: "Inline photo thumbnails on ticket and water point lists.", icon: "camera", initial: true },
  { key: "offline", label: "Offline field mode", body: "Queue field updates while away from signal.", icon: "cloudRain", initial: false },
];

export default function AccountSettingsPage() {
  const [activeRole, setActiveRole] = useState<RoleId>("coordinator");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [values, setValues] = useState<Record<string, boolean>>(
    Object.fromEntries(prefs.map((p) => [p.key, p.initial]))
  );
  const [notice, setNotice] = useState("");
  const role = getRole(activeRole);

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Shared workspace · Account"
        title="Settings & preferences"
        description="Preview your profile, notification preferences, and role switcher. Everything here is UI-only — nothing is saved."
        actions={
          <button
            type="button"
            onClick={() => {
              setNotice("UI preview only — profile and preferences were not saved.");
            }}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-[0.85rem] font-bold text-white hover:bg-ocean"
          >
            <Icon name="check" size={15} /> Preview save
          </button>
        }
      />

      {notice ? (
        <p className="rounded-xl border border-sky/30 bg-ice px-4 py-3 text-[0.82rem] font-semibold text-ocean">
          {notice}
        </p>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5">
          <Panel title="Profile" subtitle="Illustrative account details">
            <div className="flex items-center gap-4 rounded-xl border border-line bg-paper p-4">
              <Avatar initials={role.initials} tone={role.accent} size="lg" />
              <div>
                <p className="font-display text-[1.05rem] font-bold text-ink">{role.user}</p>
                <p className="font-mono text-[0.68rem] text-muted">{role.email}</p>
                <p className="mt-1 text-[0.78rem] font-semibold text-ocean">{role.label}</p>
              </div>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="set-name" className="block text-[0.8rem] font-bold text-ink">Display name</label>
                <input
                  id="set-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={role.user}
                  className="mt-1.5 h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-[0.86rem] outline-none focus:border-azure"
                />
              </div>
              <div>
                <label htmlFor="set-phone" className="block text-[0.8rem] font-bold text-ink">Mobile number</label>
                <input
                  id="set-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 300 000 0000"
                  className="mt-1.5 h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-[0.86rem] outline-none focus:border-azure"
                />
              </div>
            </div>
          </Panel>

          <Panel title="Notification preferences" subtitle="Toggle to preview the switch state">
            <div className="divide-y divide-line">
              {prefs.map((p) => {
                const on = values[p.key];
                return (
                  <div key={p.key} className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
                    <div className="flex gap-3.5">
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${on ? "bg-mist text-ocean" : "bg-cream text-muted"}`}>
                        <Icon name={p.icon} size={18} />
                      </span>
                      <div>
                        <p className="text-[0.88rem] font-bold text-ink">{p.label}</p>
                        <p className="mt-0.5 text-[0.8rem] leading-[1.55] text-muted">{p.body}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={on}
                      aria-label={p.label}
                      onClick={() => setValues((v) => ({ ...v, [p.key]: !v[p.key] }))}
                      className={`relative mt-1 h-6 w-11 shrink-0 rounded-full transition-colors ${on ? "bg-azure" : "bg-line"}`}
                    >
                      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? "left-[22px]" : "left-0.5"}`} />
                    </button>
                  </div>
                );
              })}
            </div>
          </Panel>
        </div>

        <div className="space-y-5">
          <Panel title="Preview role" subtitle="Switch which persona this settings page represents">
            <div className="space-y-2">
              {roles.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setActiveRole(r.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors ${
                    r.id === activeRole ? "border-azure bg-ice" : "border-line bg-paper hover:bg-mist"
                  }`}
                >
                  <Avatar initials={r.initials} tone={r.accent} size="sm" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.84rem] font-bold text-ink">{r.label}</span>
                    <span className="block truncate font-mono text-[0.62rem] text-muted">{r.user}</span>
                  </span>
                  {r.id === activeRole ? <Icon name="check" size={15} className="text-ocean" /> : null}
                </button>
              ))}
            </div>
            <p className="mt-3 font-mono text-[0.62rem] text-muted/70">
              For full navigation switching, use the Switch role button in the top bar.
            </p>
          </Panel>

          <Panel title="Security" subtitle="Illustrative account controls">
            <div className="space-y-2.5 text-[0.82rem]">
              <div className="flex items-center justify-between rounded-xl border border-line bg-paper px-4 py-3">
                <span className="font-semibold text-ink">Password</span>
                <span className="font-mono text-muted">••••••••</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-line bg-paper px-4 py-3">
                <span className="font-semibold text-ink">Two-factor authentication</span>
                <span className="font-mono text-[#a86a05]">Not enabled</span>
              </div>
              <p className="rounded-xl bg-[#fff7e6] px-4 py-3 text-[0.76rem] leading-[1.6] text-[#8a5b08]">
                These are static UI previews. No authentication or account data is managed in this prototype.
              </p>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
