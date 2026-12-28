import Link from "next/link";
import { Suspense } from "react";
import { Icon, type IconName } from "@/components/Icons";
import { PageHeader, Panel, Avatar } from "@/components/app/AppPrimitives";
import { ScreenSkeleton } from "@/components/app/Loading";
import { getRole, roles } from "@/lib/mock-data";
import { getSessionProfile } from "@/lib/db/session";
import { listNotifications, listRecentTickets } from "@/lib/db/queries";

const roleIcons: Record<string, IconName> = {
  "super-admin": "shield",
  manager: "chart",
  coordinator: "clipboard",
  technician: "wrench",
  reporter: "camera",
};

export default function WorkspaceHubPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <WorkspaceHub />
    </Suspense>
  );
}

async function WorkspaceHub() {
  const session = await getSessionProfile();
  const profile = session?.profile ?? null;
  const role = profile ? getRole(profile.role as never) : null;

  const [tickets, activity] = await Promise.all([
    listRecentTickets(4),
    listNotifications(session?.user.id ?? null),
  ]);

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Paani Alert workspace"
        title={role ? `${role.label} workspace` : "Choose a role to explore"}
        description={
          session
            ? `Signed in as ${session.user.name || session.user.email}. Every role works from the same water point and ticket records — pick a workspace below, or switch roles at any time from the top bar.`
            : "Every role works from the same water point and ticket records. Pick a workspace below, or switch roles at any time from the top bar."
        }
        actions={
          <Link
            href="/app/settings"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white px-5 text-[0.85rem] font-bold text-ink hover:bg-mist"
          >
            Your settings <Icon name="arrowUpRight" size={15} />
          </Link>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {roles.map((r) => {
          const held = profile?.role === r.id;
          return (
            <Link
              key={r.id}
              href={r.home}
              className="group flex flex-col rounded-[22px] border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:border-azure/50 hover:shadow-[0_22px_50px_-36px_rgba(4,43,56,0.5)]"
            >
              <div className="flex items-center justify-between">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl ${r.accent}`}>
                  <Icon name={roleIcons[r.id]} size={22} />
                </span>
                {held ? (
                  <span className="rounded-full border border-ocean/15 bg-mist px-2.5 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-[0.08em] text-ocean">
                    Your role
                  </span>
                ) : (
                  <Icon
                    name="arrowUpRight"
                    size={18}
                    className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ocean"
                  />
                )}
              </div>
              <h2 className="mt-5 font-display text-[1.2rem] font-bold text-ink">{r.label}</h2>
              <p className="mt-2 flex-1 text-[0.86rem] leading-[1.7] text-muted">{r.description}</p>
              <div className="mt-5 flex items-center gap-2.5 border-t border-line pt-4">
                <Avatar
                  initials={held ? initialsFrom(session?.user.name) : r.initials}
                  tone={r.accent}
                  size="sm"
                />
                <span className="text-[0.78rem] font-semibold text-ink">
                  {held ? session?.user.name || session?.user.email : r.user}
                </span>
                <span className="ml-auto font-mono text-[0.64rem] text-ocean">Open →</span>
              </div>
            </Link>
          );
        })}

        <div className="flex flex-col justify-between rounded-[22px] border border-dashed border-ocean/30 bg-mist/60 p-6">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-azure text-white">
            <Icon name="qr" size={22} />
          </span>
          <div className="mt-5">
            <h2 className="font-display text-[1.2rem] font-bold text-ink">Reporter quick flow</h2>
            <p className="mt-2 text-[0.86rem] leading-[1.7] text-muted">
              Jump directly to the QR / map reporting screen with photo upload and an
              optional Gemini fault suggestion.
            </p>
          </div>
          <Link
            href="/app/report"
            className="mt-5 inline-flex items-center gap-1.5 text-[0.82rem] font-bold text-ocean"
          >
            Report a fault <Icon name="arrowRight" size={15} />
          </Link>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <Panel
          title="Live ticket snapshot"
          subtitle="Recent tickets across your network"
          action={
            <Link href="/app/tickets" className="text-[0.8rem] font-bold text-ocean">
              View all →
            </Link>
          }
          padded={false}
        >
          {tickets.length === 0 ? (
            <div className="px-5 py-10 text-center">
              <p className="text-[0.9rem] font-bold text-ink">No tickets yet</p>
              <p className="mt-1 text-[0.8rem] text-muted">Reported faults will appear here.</p>
            </div>
          ) : (
            <div className="divide-y divide-line">
              {tickets.map((t) => (
                <Link
                  key={t.id}
                  href={`/app/tickets/${t.id}`}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-mist/40"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[0.72rem] font-bold text-ocean">{t.id}</span>
                    <div>
                      <p className="text-[0.86rem] font-bold text-ink">
                        {t.pointId} · {t.category}
                      </p>
                      <p className="text-[0.74rem] text-muted">
                        {t.zone} · {t.assignee ?? "Unassigned"}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[0.68rem] text-muted">{t.elapsed} open</span>
                </Link>
              ))}
            </div>
          )}
        </Panel>

        <Panel title="Recent activity" subtitle="Across all roles">
          {activity.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-[0.9rem] font-bold text-ink">No activity yet</p>
              <p className="mt-1 text-[0.8rem] text-muted">
                Updates from reports and repairs will show up here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {activity.slice(0, 4).map((n) => (
                <div key={`${n.title}-${n.time}`} className="flex gap-3">
                  <span
                    className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg ${
                      n.tone === "alert"
                        ? "bg-[#fff0ec] text-coral"
                        : n.tone === "done"
                          ? "bg-[#e7f8f1] text-mint"
                          : "bg-mist text-ocean"
                    }`}
                  >
                    <Icon
                      name={n.tone === "done" ? "checkCircle" : n.tone === "alert" ? "alert" : "bell"}
                      size={15}
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.84rem] font-bold text-ink">{n.title}</p>
                    <p className="mt-0.5 text-[0.78rem] leading-[1.5] text-muted">{n.body}</p>
                    <p className="mt-1 font-mono text-[0.62rem] text-muted/70">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
}

function initialsFrom(name?: string): string {
  if (!name) return "YOU";
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");
}
