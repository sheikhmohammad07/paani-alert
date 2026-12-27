"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Icon, type IconName } from "@/components/Icons";
import { PageHeader, Panel } from "@/components/app/AppPrimitives";
import type { NotificationItem } from "@/lib/mock-data";

const toneIcons: Record<string, IconName> = {
  alert: "alert",
  progress: "route",
  done: "checkCircle",
  neutral: "sparkles",
};

const toneClasses: Record<string, string> = {
  alert: "bg-[#fff0ec] text-coral",
  progress: "bg-[#fff7e6] text-[#a86a05]",
  done: "bg-[#e7f8f1] text-mint",
  neutral: "bg-mist text-ocean",
};

export function NotificationsView({ notifications }: { notifications: NotificationItem[] }) {
  const [readOverrides, setReadOverrides] = useState<Record<number, boolean>>({});
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const isRead = (index: number) => readOverrides[index] ?? !notifications[index].unread;
  const unreadCount = useMemo(
    () => notifications.filter((_, i) => !isRead(i)).length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [notifications, readOverrides]
  );

  const visible = notifications
    .map((n, index) => ({ n, index }))
    .filter(({ index }) => filter === "all" || !isRead(index));

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Shared workspace · Inbox"
        title="Notifications"
        description="Fault alerts, assignment updates, and repair confirmations across your water point network."
        actions={
          <button
            type="button"
            onClick={() =>
              setReadOverrides(Object.fromEntries(notifications.map((_, i) => [i, true])))
            }
            className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white px-5 text-[0.85rem] font-bold text-ink hover:bg-mist"
          >
            <Icon name="check" size={15} className="text-ocean" /> Mark all read
          </button>
        }
      />

      <div className="flex flex-wrap items-center gap-2">
        {([
          { id: "all", label: `All (${notifications.length})` },
          { id: "unread", label: `Unread (${unreadCount})` },
        ] as const).map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`rounded-full border px-4 py-2 text-[0.82rem] font-bold transition-colors ${
              filter === f.id
                ? "border-ink bg-ink text-white"
                : "border-line bg-white text-muted hover:text-ink"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <Panel title="Activity feed" subtitle="Updates appear here as work happens">
        {visible.length === 0 ? (
          <div className="py-10 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-mist text-ocean">
              <Icon name="bell" size={24} />
            </span>
            <p className="mt-4 font-display text-[1.1rem] font-bold text-ink">
              {filter === "unread" ? "You're all caught up" : "No notifications yet"}
            </p>
            <p className="mt-1 text-[0.84rem] text-muted">
              Fault alerts, assignments, and repair updates will show up here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-line">
            {visible.map(({ n, index }) => {
              const read = isRead(index);
              return (
                <div key={`${n.title}-${index}`} className={`flex gap-4 px-1 py-4 ${read ? "opacity-75" : ""}`}>
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${toneClasses[n.tone]}`}>
                    <Icon name={toneIcons[n.tone]} size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-[0.9rem] font-bold text-ink">{n.title}</p>
                      {!read ? <span className="h-2 w-2 rounded-full bg-coral" /> : null}
                    </div>
                    <p className="mt-1 text-[0.84rem] leading-[1.6] text-muted">{n.body}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 font-mono text-[0.64rem] text-muted/75">
                      <span>{n.time}</span>
                      <Link href="/app/tickets" className="font-bold text-ocean hover:text-ink">
                        Open tickets →
                      </Link>
                      <button
                        type="button"
                        onClick={() => setReadOverrides((r) => ({ ...r, [index]: !read }))}
                        className="font-bold text-ocean hover:text-ink"
                      >
                        {read ? "Mark unread" : "Mark read"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Panel>
    </div>
  );
}
