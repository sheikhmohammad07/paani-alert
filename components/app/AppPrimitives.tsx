import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/Icons";
import { StatusPill } from "@/components/ui";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-end">
      <div>
        {eyebrow ? (
          <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.13em] text-ocean">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-2 font-display text-[clamp(1.7rem,3vw,2.3rem)] font-bold leading-[1.12] text-ink">
          {title}
        </h1>
        {description ? (
          <p className="mt-2 max-w-2xl text-[0.9rem] leading-[1.65] text-muted">
            {description}
          </p>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2.5">{actions}</div> : null}
    </div>
  );
}

export function Panel({
  title,
  subtitle,
  action,
  children,
  className = "",
  padded = true,
}: {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <section className={`overflow-hidden rounded-[20px] border border-line bg-white ${className}`}>
      {title ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
          <div>
            <h2 className="font-display text-[1rem] font-bold text-ink">{title}</h2>
            {subtitle ? <p className="mt-0.5 text-[0.78rem] text-muted">{subtitle}</p> : null}
          </div>
          {action}
        </div>
      ) : null}
      <div className={padded ? "p-5" : ""}>{children}</div>
    </section>
  );
}

export function StatCard({
  label,
  value,
  note,
  icon,
  tone = "bg-mist text-ocean",
}: {
  label: string;
  value: string;
  note?: string;
  icon: IconName;
  tone?: string;
}) {
  return (
    <div className="rounded-[20px] border border-line bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-[0.78rem] font-semibold text-muted">{label}</p>
        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${tone}`}>
          <Icon name={icon} size={17} />
        </span>
      </div>
      <p className="mt-3 font-display text-[2rem] font-bold leading-none text-ink">{value}</p>
      {note ? <p className="mt-2.5 font-mono text-[0.66rem] text-muted">{note}</p> : null}
    </div>
  );
}

export function Avatar({
  initials,
  tone = "bg-ocean text-white",
  size = "md",
}: {
  initials: string;
  tone?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: "h-8 w-8 text-[0.68rem]",
    md: "h-10 w-10 text-[0.78rem]",
    lg: "h-12 w-12 text-[0.9rem]",
  };
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full font-display font-bold ${sizes[size]} ${tone}`}
    >
      {initials}
    </span>
  );
}

export function PointStatusBadge({ status }: { status: string }) {
  const map: Record<string, "alert" | "progress" | "done" | "neutral"> = {
    Fault: "alert",
    "In repair": "progress",
    "In triage": "progress",
    Flowing: "done",
    Active: "done",
    Onboarding: "progress",
    Pilot: "neutral",
    Invited: "neutral",
  };
  return <StatusPill tone={map[status] ?? "neutral"}>{status}</StatusPill>;
}

export function FaultPhoto({ variant = "leak", className = "h-full w-full" }: { variant?: "leak" | "fixed" | "pump"; className?: string }) {
  return (
    <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
      <rect width="160" height="120" fill={variant === "fixed" ? "#e8f4ec" : "#dce8e4"} />
      <path d="M0 82h160v38H0z" fill={variant === "fixed" ? "#d0e8d9" : "#c5d6cf"} />
      <rect x="52" y="18" width="56" height="84" rx="5" fill="#9ab2ae" />
      <rect x="60" y="28" width="40" height="52" rx="3" fill="#bfd2ce" />
      <rect x="38" y="70" width="84" height="9" rx="4.5" fill="#6d8b8a" />
      <path d="M122 70h20v8h-20z" fill="#6d8b8a" />
      {variant === "fixed" ? (
        <>
          <path d="M140 78c0 8-4 13-4 17a4 4 0 0 0 8 0c0-4-4-9-4-17Z" fill="#56c7f4" />
          <circle cx="122" cy="74" r="12" fill="#1ea97c" opacity="0.2" />
          <path d="m117 74 4 4 7-8" stroke="#0f7c5b" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <path d="M141 78c0 9-5 15-5 20a5 5 0 0 0 10 0c0-5-5-11-5-20Z" fill="#56c7f4" />
          <ellipse cx="136" cy="106" rx="20" ry="6" fill="#8fd8f5" opacity="0.85" />
          <circle cx="122" cy="74" r="13" fill="#f06449" opacity="0.22" />
          <path d="M122 66v9" stroke="#c8472e" strokeWidth="3" strokeLinecap="round" />
          <circle cx="122" cy="80" r="2" fill="#c8472e" />
        </>
      )}
      <path d="M68 42h24M68 50h16" stroke="#7e9b99" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function QrPlate({ code }: { code: string }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-line bg-white p-5">
      <div className="grid h-32 w-32 place-items-center rounded-xl border border-line bg-paper text-ink">
        <Icon name="qr" size={104} strokeWidth={1.2} />
      </div>
      <p className="font-mono text-[0.72rem] font-bold tracking-[0.08em] text-ocean">{code}</p>
      <p className="font-mono text-[0.6rem] text-muted">Scan to report a fault</p>
    </div>
  );
}

export function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-left">
        <thead>
          <tr className="border-b border-line bg-paper">
            {headers.map((h) => (
              <th
                key={h}
                className="px-4 py-3 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.1em] text-muted"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row, i) => (
            <tr key={i} className="transition-colors hover:bg-mist/35">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3.5 text-[0.85rem] text-ink">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
