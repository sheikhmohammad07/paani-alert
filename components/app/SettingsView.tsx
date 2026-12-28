"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon, type IconName } from "@/components/Icons";
import { PageHeader, Panel, Avatar } from "@/components/app/AppPrimitives";
import { updateProfile } from "@/lib/actions/profile";
import { authClient } from "@/lib/auth/client";
import { getRole, type RoleId } from "@/lib/mock-data";

export type SettingsProfile = {
  name: string;
  email: string;
  role: RoleId;
  zone: string | null;
  phone: string | null;
  organisation: string | null;
  preferences: Record<string, boolean>;
};

const prefs: { key: string; label: string; body: string; icon: IconName }[] = [
  {
    key: "sms",
    label: "SMS alerts for high-priority faults",
    body: "Get a text when a high-priority report arrives in your zone.",
    icon: "bell",
  },
  {
    key: "digest",
    label: "Daily repair summary",
    body: "A single morning digest of open tickets and median repair times.",
    icon: "clipboard",
  },
  {
    key: "photos",
    label: "Show before & after photos in list",
    body: "Inline photo thumbnails on ticket and water point lists.",
    icon: "camera",
  },
  {
    key: "offline",
    label: "Offline field mode",
    body: "Queue field updates while away from signal.",
    icon: "cloudRain",
  },
];

export function SettingsView({ profile }: { profile: SettingsProfile }) {
  const router = useRouter();
  const role = getRole(profile.role);

  const [name, setName] = useState(profile.name);
  const [zone, setZone] = useState(profile.zone ?? "");
  const [phone, setPhone] = useState(profile.phone ?? "");
  const [values, setValues] = useState<Record<string, boolean>>(() => {
    const stored = profile.preferences ?? {};
    return Object.fromEntries(prefs.map((p) => [p.key, stored[p.key] ?? false]));
  });
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  const dirty =
    name.trim() !== profile.name ||
    zone.trim() !== (profile.zone ?? "") ||
    phone.trim() !== (profile.phone ?? "");

  const save = async () => {
    setSaving(true);
    setNotice("");
    setError("");
    const result = await updateProfile({ name, zone, phone });
    setSaving(false);
    if (!result.ok) {
      setError(result.error ?? "Could not save your profile.");
      return;
    }
    setNotice("Profile saved to Neon Postgres.");
    router.refresh();
  };

  const toggle = async (key: string) => {
    const next = { ...values, [key]: !values[key] };
    setValues(next);
    setNotice("");
    setError("");
    const result = await updateProfile({ preferences: next });
    if (!result.ok) {
      setError(result.error ?? "Could not save that preference.");
      setValues(values);
      return;
    }
    setNotice("Notification preference saved.");
    router.refresh();
  };

  const sendReset = async () => {
    setNotice("");
    setError("");
    const { error: resetError } = await authClient.requestPasswordReset({
      email: profile.email,
    });
    if (resetError) {
      setError(resetError.message ?? "Could not send the reset email.");
      return;
    }
    setResetSent(true);
  };

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Shared workspace · Account"
        title="Settings & preferences"
        description="Your profile, notification choices, and account security — everything here is stored against your Neon Auth user."
      />

      {notice ? (
        <p className="rounded-xl border border-[#c4ebdc] bg-[#f2fbf7] px-4 py-3 text-[0.82rem] font-semibold text-[#0f7c5b]">
          {notice}
        </p>
      ) : null}
      {error ? (
        <p className="rounded-xl border border-[#f9d4ca] bg-[#fff0ec] px-4 py-3 text-[0.82rem] font-semibold text-[#c8472e]">
          {error}
        </p>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5">
          <Panel title="Profile" subtitle="How you appear across the workspace">
            <div className="flex items-center gap-4 rounded-xl border border-line bg-paper p-4">
              <Avatar
                initials={
                  profile.name
                    .split(" ")
                    .map((p) => p[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase() || role.initials
                }
                tone={role.accent}
                size="lg"
              />
              <div className="min-w-0">
                <p className="truncate font-display text-[1.05rem] font-bold text-ink">
                  {profile.name || "Unnamed account"}
                </p>
                <p className="truncate font-mono text-[0.68rem] text-muted">{profile.email}</p>
                <p className="mt-1 text-[0.78rem] font-semibold text-ocean">{role.label}</p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="set-name" className="block text-[0.8rem] font-bold text-ink">
                  Display name
                </label>
                <input
                  id="set-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-[0.86rem] outline-none focus:border-azure"
                />
              </div>
              <div>
                <label htmlFor="set-phone" className="block text-[0.8rem] font-bold text-ink">
                  Mobile number
                </label>
                <input
                  id="set-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 300 000 0000"
                  className="mt-1.5 h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-[0.86rem] outline-none focus:border-azure"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="set-zone" className="block text-[0.8rem] font-bold text-ink">
                  Zone you cover
                </label>
                <input
                  id="set-zone"
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                  placeholder="e.g. North Karachi"
                  className="mt-1.5 h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-[0.86rem] outline-none focus:border-azure"
                />
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={save}
                disabled={saving || !dirty}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-[0.86rem] font-bold text-white transition-colors hover:bg-ocean disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Icon name="check" size={15} />
                {saving ? "Saving…" : "Save profile"}
              </button>
              {dirty ? (
                <span className="font-mono text-[0.66rem] text-muted">Unsaved changes</span>
              ) : (
                <span className="font-mono text-[0.66rem] text-muted/70">Up to date</span>
              )}
            </div>
          </Panel>

          <Panel
            title="Notification preferences"
            subtitle="Saved against your profile as you toggle them"
          >
            <div className="divide-y divide-line">
              {prefs.map((p) => {
                const on = values[p.key];
                return (
                  <div
                    key={p.key}
                    className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <div className="flex gap-3.5">
                      <span
                        className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
                          on ? "bg-mist text-ocean" : "bg-cream text-muted"
                        }`}
                      >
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
                      onClick={() => toggle(p.key)}
                      className={`relative mt-1 h-6 w-11 shrink-0 rounded-full transition-colors ${
                        on ? "bg-azure" : "bg-line"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                          on ? "left-[22px]" : "left-0.5"
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </Panel>
        </div>

        <div className="space-y-5">
          <Panel title="Workspace" subtitle="Assigned when your account was created">
            <dl className="space-y-3 text-[0.84rem]">
              {[
                ["Role", role.label],
                ["Organisation", profile.organisation ?? "No organisation yet"],
                ["Zone", profile.zone || "Not set"],
                ["Email", profile.email],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-center justify-between gap-3 border-b border-line pb-2.5 last:border-0 last:pb-0"
                >
                  <dt className="shrink-0 text-muted">{k}</dt>
                  <dd className="truncate font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <Link
              href={role.home}
              className="mt-4 flex items-center justify-between rounded-xl border border-line bg-paper px-4 py-3 text-[0.84rem] font-bold text-ink hover:bg-mist"
            >
              Open the {role.short} workspace
              <Icon name="arrowUpRight" size={16} className="text-ocean" />
            </Link>
            <p className="mt-3 font-mono text-[0.62rem] leading-[1.6] text-muted/70">
              Your role is set at sign-up and can only be changed by a super admin.
            </p>
          </Panel>

          <Panel title="Security" subtitle="Managed by Neon Auth">
            <div className="space-y-2.5 text-[0.82rem]">
              <div className="flex items-center justify-between rounded-xl border border-line bg-paper px-4 py-3">
                <span className="font-semibold text-ink">Sign-in method</span>
                <span className="font-mono text-muted">Email &amp; password</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-line bg-paper px-4 py-3">
                <span className="font-semibold text-ink">Session</span>
                <span className="font-mono text-muted">JWT cookie</span>
              </div>
              <button
                type="button"
                onClick={sendReset}
                disabled={resetSent}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-ocean/25 bg-mist text-[0.84rem] font-bold text-ocean transition-colors hover:bg-ice disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Icon name="send" size={15} />
                {resetSent ? `Reset link sent to ${profile.email}` : "Email me a password reset link"}
              </button>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
