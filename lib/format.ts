/** Date and duration formatting shared by the query layer and the UI. */

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

function diffParts(from: Date, to: Date = new Date()) {
  const ms = Math.max(0, to.getTime() - from.getTime());
  return {
    ms,
    minutes: Math.floor(ms / MINUTE),
    hours: Math.floor(ms / HOUR),
    days: Math.floor(ms / DAY),
  };
}

/** "just now" · "12m ago" · "4h ago" · "3d ago" · "12 Dec" */
export function relativeTime(value: Date | string | null): string {
  if (!value) return "—";
  const date = typeof value === "string" ? new Date(value) : value;
  const { minutes, hours, days } = diffParts(date);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

/** Compact "time since" for the elapsed column: "42m" · "4h" · "3d" */
export function elapsedSince(value: Date | string | null): string {
  if (!value) return "—";
  const date = typeof value === "string" ? new Date(value) : value;
  const { minutes, hours, days } = diffParts(date);
  if (minutes < 1) return "<1m";
  if (minutes < 60) return `${minutes}m`;
  if (hours < 24) return `${hours}h`;
  return `${days}d`;
}

/** "27 Dec 2026" */
export function formatDate(value: Date | string | null): string {
  if (!value) return "—";
  const date = typeof value === "string" ? new Date(value) : value;
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

/** "27 Dec, 6:12 PM" */
export function formatDateTime(value: Date | string | null): string {
  if (!value) return "—";
  const date = typeof value === "string" ? new Date(value) : value;
  const day = date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  const time = date.toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" });
  return `${day}, ${time}`;
}

/** Hours as a compact duration: "45m" · "4.2h" · "3d" */
export function formatDuration(hours: number | null | undefined): string {
  if (hours === null || hours === undefined || !Number.isFinite(hours)) return "—";
  if (hours < 1) return `${Math.max(1, Math.round(hours * 60))}m`;
  if (hours < 24) return `${hours < 10 ? hours.toFixed(1) : Math.round(hours)}h`;
  return `${(hours / 24).toFixed(1)}d`;
}

export function initialsOf(name: string | null | undefined): string {
  if (!name) return "??";
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");
}
