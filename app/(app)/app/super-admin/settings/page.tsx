import { Suspense } from "react";
import { Icon, type IconName } from "@/components/Icons";
import { PageHeader, Panel } from "@/components/app/AppPrimitives";
import { ScreenSkeleton } from "@/components/app/Loading";
import { geminiConfigured } from "@/lib/gemini";
import { photoStorageConfigured } from "@/lib/photos";
import { getStats } from "@/lib/db/queries";
import { requireRole, ROUTE_ROLES } from "@/lib/db/guards";

type Status = {
  key: string;
  title: string;
  body: string;
  icon: IconName;
  state: "On" | "Off" | "Local";
  detail: string;
};

export default function PlatformSettingsPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <PlatformSettings />
    </Suspense>
  );
}

async function PlatformSettings() {
  await requireRole(...ROUTE_ROLES.superAdmin);
  const stats = await getStats();
  const gemini = geminiConfigured();
  const cloudinary = photoStorageConfigured();
  const authConfigured = Boolean(process.env.NEON_AUTH_BASE_URL);

  const controls: Status[] = [
    {
      key: "auth",
      title: "Authentication",
      body: "Sign-up, sign-in, sessions, and password reset.",
      icon: "shield",
      state: authConfigured ? "On" : "Off",
      detail: authConfigured ? "Neon Auth · JWT session cookie" : "NEON_AUTH_BASE_URL is not set",
    },
    {
      key: "photos",
      title: "Fault photo storage",
      body: "Before-photos from reporters and after-photos from technicians.",
      icon: "camera",
      state: cloudinary ? "On" : "Local",
      detail: cloudinary
        ? "Cloudinary unsigned upload"
        : "Local .uploads directory served by /api/photos",
    },
    {
      key: "gemini",
      title: "Gemini photo triage",
      body: "Suggests the likely fault and parts from the report photo before assignment.",
      icon: "sparkles",
      state: gemini ? "On" : "Off",
      detail: gemini
        ? (process.env.GEMINI_MODEL ?? "gemini-2.0-flash")
        : "GEMINI_API_KEY is not set — reports are triaged by a coordinator",
    },
    {
      key: "qr",
      title: "Require a QR plate or map pin",
      body: "Every report must reference a registered water point, or register a new one.",
      icon: "qr",
      state: "On",
      detail: "Enforced by the report action",
    },
    {
      key: "after",
      title: "Require an after-photo to close",
      body: "Technicians attach a photo of the repaired point before a ticket is verified.",
      icon: "camera",
      state: "Off",
      detail: "Not enforced — the after-photo is optional",
    },
    {
      key: "offline",
      title: "Offline queue for field crews",
      body: "Capture updates without signal and sync them when the connection returns.",
      icon: "cloudRain",
      state: "Off",
      detail: "Not built",
    },
  ];

  const targets = [
    { priority: "High priority", hours: "4 hours", note: "No water, pump failure, dirty water" },
    { priority: "Every other report", hours: "8 hours", note: "Stored as sla_hours on each ticket" },
  ];

  const permissions = [
    { role: "Super Admin", access: "Create organisations, platform settings" },
    { role: "Programme Manager", access: "Insights, tickets, water points" },
    { role: "Zone Coordinator", access: "Assign technicians, move tickets, add notes" },
    { role: "Field Technician", access: "Advance and annotate assigned jobs" },
    { role: "Reporter", access: "Submit reports, track tickets, edit own profile" },
  ];

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Super Admin · Configuration"
        title="Platform settings"
        description="What this deployment actually enforces, and how it is wired up — read straight from the environment and the database."
      />

      <div className="grid gap-5 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-5">
          <Panel title="Workflow controls" subtitle="Live status across every organisation">
            <div className="divide-y divide-line">
              {controls.map((c) => (
                <div key={c.key} className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
                  <div className="flex gap-3.5">
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
                        c.state === "On"
                          ? "bg-mist text-ocean"
                          : c.state === "Local"
                            ? "bg-[#fff7e6] text-[#a86a05]"
                            : "bg-cream text-muted"
                      }`}
                    >
                      <Icon name={c.icon} size={18} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.9rem] font-bold text-ink">{c.title}</p>
                      <p className="mt-1 text-[0.82rem] leading-[1.6] text-muted">{c.body}</p>
                      <p className="mt-1.5 font-mono text-[0.66rem] text-ocean">{c.detail}</p>
                    </div>
                  </div>
                  <span
                    className={`mt-1 shrink-0 rounded-full px-3 py-1 font-mono text-[0.64rem] font-bold uppercase tracking-[0.08em] ${
                      c.state === "On"
                        ? "bg-[#e7f8f1] text-[#0f7c5b]"
                        : c.state === "Local"
                          ? "bg-[#fff7e6] text-[#a86a05]"
                          : "bg-cream text-muted"
                    }`}
                  >
                    {c.state}
                  </span>
                </div>
              ))}
            </div>
          </Panel>

          <Panel
            title="Default repair targets"
            subtitle="Written to sla_hours when a report is opened"
          >
            <div className="space-y-3">
              {targets.map((t) => (
                <div
                  key={t.priority}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-paper px-4 py-3"
                >
                  <div>
                    <p className="text-[0.84rem] font-semibold text-ink">{t.priority}</p>
                    <p className="mt-0.5 font-mono text-[0.66rem] text-muted">{t.note}</p>
                  </div>
                  <span className="font-mono text-[0.78rem] font-bold text-ocean">{t.hours}</span>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        <div className="space-y-5">
          <Panel title="Role permissions" subtitle="Enforced by every server action">
            <div className="space-y-3 text-[0.8rem]">
              {permissions.map((r) => (
                <div key={r.role} className="border-b border-line pb-2.5 last:border-0 last:pb-0">
                  <p className="font-bold text-ink">{r.role}</p>
                  <p className="mt-0.5 text-muted">{r.access}</p>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Platform at a glance" subtitle="Live counts from Neon Postgres">
            <dl className="space-y-3 text-[0.84rem]">
              {[
                ["Organisations", String(stats.totalOrgs)],
                ["Accounts", String(stats.totalUsers)],
                ["Water points", String(stats.totalPoints)],
                ["Tickets opened", String(stats.totalTickets)],
                ["Repairs verified", String(stats.verified)],
                ["Zones covered", String(stats.totalZones)],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-center justify-between border-b border-line pb-2.5 last:border-0 last:pb-0"
                >
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-mono font-bold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Panel>
        </div>
      </div>
    </div>
  );
}
