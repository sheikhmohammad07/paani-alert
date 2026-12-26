"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon, type IconName } from "@/components/Icons";
import { PageHeader, Panel } from "@/components/app/AppPrimitives";
import { notifications } from "@/lib/mock-data";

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

export default function NotificationsPage() {
  const [read, setRead] = useState<Record<string, boolean>>(
    Object.fromEntries(notifications.map((n, i) => [n.title, !n.unread]))
  );
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const visible = notifications.filter((n) => filter === "all" || !read[n.title]);
  const unreadCount = notifications.filter((n) => !read[n.title]).length;

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Shared workspace · Inbox"
        title="Notifications"
        description="Fault alerts, assignment updates, and repair confirmations across your water point network."
        actions={
          <button
            type="button"
            onClick={() => setRead(Object.fromEntries(notifications.map((n) => [n.title, true])))}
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

      <Panel title="Activity feed" subtitle="Illustrative demo notifications · read state is local to this page">
        {visible.length === 0 ? (
          <div className="py-10 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#e7f8f1] text-mint">
              <Icon name="checkCircle" size={24} />
            </span>
            <p className="mt-4 font-display text-[1.1rem] font-bold text-ink">All caught up</p>
            <p className="mt-1 text-[0.84rem] text-muted">No unread notifications in this preview.</p>
          </div>
        ) : (
          <div className="divide-y divide-line">
            {visible.map((n) => {
              const isRead = read[n.title];
              return (
                <div key={n.title} className={`flex gap-4 px-1 py-4 ${isRead ? "opacity-75" : ""}`}>
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${toneClasses[n.tone]}`}>
                    <Icon name={toneIcons[n.tone]} size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-[0.9rem] font-bold text-ink">{n.title}</p>
                      {!isRead ? <span className="h-2 w-2 rounded-full bg-coral" /> : null}
                    </div>
                    <p className="mt-1 text-[0.84rem] leading-[1.6] text-muted">{n.body}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 font-mono text-[0.64rem] text-muted/75">
                      <span>{n.time}</span>
                      <Link href="/app/tickets" className="font-bold text-ocean hover:text-ink">
                        Open tickets →
                      </Link>
                      <button
                        type="button"
                        onClick={() => setRead((r) => ({ ...r, [n.title]: !r[n.title] }))}
                        className="font-bold text-ocean hover:text-ink"
                      >
                        {isRead ? "Mark unread" : "Mark read"}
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
