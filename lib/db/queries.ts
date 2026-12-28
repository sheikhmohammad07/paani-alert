import { pool } from "@/lib/db";
import type {
  DirectoryUser,
  FaultBreakdownItem,
  NotificationItem,
  Organisation,
  Technician,
  Ticket,
  TicketStatus,
  WaterPoint,
  ZonePerformance,
} from "@/lib/mock-data";
import { roles } from "@/lib/mock-data";
import { elapsedSince, formatDate, formatDuration, initialsOf, relativeTime } from "@/lib/format";

/**
 * Read layer for Paani Alert. Every function returns data already shaped for
 * the UI, so server components can hand the result straight to a view.
 */

/** Run a read-only statement and return its rows, typed by the caller. */
async function rows<T>(text: string, params: unknown[] = []): Promise<T[]> {
  const result = await pool.query(text, params as never[]);
  return result.rows as T[];
}

async function one<T>(text: string, params: unknown[] = []): Promise<T | null> {
  const list = await rows<T>(text, params);
  return list[0] ?? null;
}

export const TICKET_STATUS_ORDER: TicketStatus[] = [
  "new",
  "triage",
  "assigned",
  "on-site",
  "in-repair",
  "verified",
];

const TIMELINE_STEPS: { status: TicketStatus; title: string; detail: string }[] = [
  {
    status: "new",
    title: "Report received",
    detail: "Photo and description logged from the QR or map report.",
  },
  {
    status: "triage",
    title: "In triage",
    detail: "A coordinator reviews the fault and confirms the likely cause.",
  },
  {
    status: "assigned",
    title: "Technician assigned",
    detail: "The right field technician is given the repair job.",
  },
  {
    status: "on-site",
    title: "Technician on site",
    detail: "Arrival at the water point with the before-photo captured.",
  },
  {
    status: "in-repair",
    title: "Repair in progress",
    detail: "Parts replaced and water flow being restored.",
  },
  {
    status: "verified",
    title: "Repair verified",
    detail: "Flow confirmed at the point and the reporter notified.",
  },
];

export function timelineTitleFor(status: TicketStatus): string {
  return TIMELINE_STEPS.find((s) => s.status === status)?.title ?? "Report received";
}

/** The canonical event written when a ticket reaches `status`. */
export function timelineStepFor(status: TicketStatus): { title: string; detail: string } {
  const step = TIMELINE_STEPS.find((s) => s.status === status);
  return { title: step?.title ?? "Report received", detail: step?.detail ?? "" };
}

/** True when an event title belongs to the six-step repair timeline. */
export function isTimelineStepTitle(title: string): boolean {
  return TIMELINE_STEPS.some((step) => step.title === title);
}

/** Display name of an organisation, for profile and settings screens. */
export async function getOrganisationName(id: string | null): Promise<string | null> {
  if (!id) return null;
  return (await one<{ name: string }>(`select name from organisations where id = $1 limit 1`, [id]))
    ?.name ?? null;
}

export type TicketActivity = {
  title: string;
  detail: string;
  state: string;
  occurred_at: Date;
};

/**
 * Every event on a ticket, oldest first — includes notes and field updates
 * that sit outside the six canonical timeline steps.
 */
export async function listTicketActivity(ticketId: string): Promise<TicketActivity[]> {
  return rows<TicketActivity>(
    `select title, detail, state, occurred_at
       from ticket_events
      where ticket_id = $1
      order by occurred_at asc, id asc`,
    [ticketId]
  );
}

export function slaLabel(
  createdAt: Date,
  slaHours: number,
  status: TicketStatus
): string {
  if (status === "verified") return "Met";
  const due = createdAt.getTime() + slaHours * 3_600_000;
  const remaining = due - Date.now();
  if (remaining <= 0) return "Overdue";
  const hours = remaining / 3_600_000;
  return hours < 1 ? `${Math.max(1, Math.round(remaining / 60_000))}m left` : `${Math.round(hours)}h left`;
}

export function isOverdue(createdAt: Date, slaHours: number, status: TicketStatus): boolean {
  if (status === "verified") return false;
  return createdAt.getTime() + slaHours * 3_600_000 < Date.now();
}

type TicketRow = {
  id: string;
  water_point_id: string;
  zone: string;
  category: string;
  priority: string;
  status: string;
  reporter_name: string | null;
  reporter_phone: string | null;
  note: string | null;
  photo_url: string | null;
  after_photo_url: string | null;
  gemini_suggestion: string | null;
  gemini_confidence: number | null;
  parts: string | null;
  assignee_id: string | null;
  sla_hours: number;
  created_at: Date;
  updated_at: Date;
  verified_at: Date | null;
  point_name: string | null;
  assignee_name: string | null;
};

type EventRow = {
  ticket_id: string;
  title: string;
  detail: string;
  state: string;
  occurred_at: Date;
};

function buildTimeline(status: TicketStatus, events: EventRow[]) {
  const currentIndex = TICKET_STATUS_ORDER.indexOf(status);
  const byTitle = new Map(events.map((e) => [e.title, e]));

  return TIMELINE_STEPS.map((step, index) => {
    const event = byTitle.get(step.title);
    const state: "done" | "current" | "pending" =
      index < currentIndex ? "done" : index === currentIndex ? "current" : "pending";
    return {
      title: step.title,
      detail: event?.detail ?? step.detail,
      time: event ? relativeTime(event.occurred_at) : "—",
      state,
    };
  });
}

function toTicket(row: TicketRow, events: EventRow[]): Ticket {
  const status = row.status as TicketStatus;
  return {
    id: row.id,
    pointId: row.water_point_id,
    pointName: row.point_name ?? "Water point",
    zone: row.zone,
    category: row.category,
    priority: (row.priority as Ticket["priority"]) ?? "Medium",
    status,
    reporter: row.reporter_name ?? "Public reporter",
    assignee: row.assignee_name ?? null,
    created: relativeTime(row.created_at),
    elapsed: elapsedSince(row.created_at),
    sla: slaLabel(row.created_at, row.sla_hours, status),
    note: row.note?.trim() || "No description was provided with this report.",
    photoUrl: row.photo_url,
    afterPhotoUrl: row.after_photo_url,
    gemini: row.gemini_suggestion ?? "",
    confidence: row.gemini_confidence ?? 0,
    parts: row.parts ?? "",
    timeline: buildTimeline(status, events),
  };
}

const TICKET_SELECT = `
  select t.*, w.name as point_name, p.name as assignee_name
  from tickets t
  left join water_points w on w.id = t.water_point_id
  left join profiles p on p.user_id = t.assignee_id
`;

async function eventsFor(ticketIds: string[]): Promise<Map<string, EventRow[]>> {
  const map = new Map<string, EventRow[]>();
  if (ticketIds.length === 0) return map;
  const list = await rows<EventRow>(
    `select ticket_id, title, detail, state, occurred_at
       from ticket_events
      where ticket_id = any($1::text[])
      order by occurred_at asc, id asc`,
    [ticketIds]
  );
  for (const event of list) {
    const bucket = map.get(event.ticket_id);
    if (bucket) bucket.push(event);
    else map.set(event.ticket_id, [event]);
  }
  return map;
}

/** Every ticket, newest first. */
export async function listTickets(): Promise<Ticket[]> {
  const list = await rows<TicketRow>(`${TICKET_SELECT} order by t.created_at desc`);
  const events = await eventsFor(list.map((t) => t.id));
  return list.map((t) => toTicket(t, events.get(t.id) ?? []));
}

/** Newest tickets only — used by the workspace hub snapshot. */
export async function listRecentTickets(limit = 6): Promise<Ticket[]> {
  const list = await rows<TicketRow>(`${TICKET_SELECT} order by t.created_at desc limit $1`, [
    limit,
  ]);
  const events = await eventsFor(list.map((t) => t.id));
  return list.map((t) => toTicket(t, events.get(t.id) ?? []));
}

/** One ticket by its public ID (case-insensitive), or null. */
export async function getTicket(id: string): Promise<Ticket | null> {
  const clean = id.trim().toUpperCase();
  if (!clean) return null;
  const row = await one<TicketRow>(`${TICKET_SELECT} where upper(t.id) = $1 limit 1`, [clean]);
  if (!row) return null;
  const events = await eventsFor([row.id]);
  return toTicket(row, events.get(row.id) ?? []);
}

/** Open jobs assigned to one technician. */export async function listTechnicianJobs(userId: string): Promise<Ticket[]> {
  const list = await rows<TicketRow>(
    `${TICKET_SELECT} where t.assignee_id = $1 and t.status <> 'verified' order by t.created_at asc`,
    [userId]
  );
  const events = await eventsFor(list.map((t) => t.id));
  return list.map((t) => toTicket(t, events.get(t.id) ?? []));
}

/** Open high-priority tickets across every tenant. */
export async function listHighPriorityTickets(limit = 8): Promise<Ticket[]> {
  const list = await rows<TicketRow>(
    `${TICKET_SELECT}
      where t.priority = 'High' and t.status <> 'verified'
      order by t.created_at desc
      limit $1`,
    [limit]
  );
  const events = await eventsFor(list.map((t) => t.id));
  return list.map((t) => toTicket(t, events.get(t.id) ?? []));
}

// ---------------------------------------------------------------------------
// Water points
// ---------------------------------------------------------------------------

type WaterPointRow = {
  id: string;
  zone: string;
  name: string;
  type: string;
  status: string;
  qr_code: string;
  repairs: number;
  last_check_at: Date | null;
};

function toWaterPoint(row: WaterPointRow): WaterPoint {
  return {
    id: row.id,
    zone: row.zone,
    name: row.name,
    status: row.status,
    type: row.type,
    lastCheck: row.last_check_at ? relativeTime(row.last_check_at) : "Never",
    repairs: row.repairs,
    qr: row.qr_code,
  };
}

export async function listWaterPoints(): Promise<WaterPoint[]> {
  const list = await rows<WaterPointRow>(
    `select * from water_points order by zone asc, id asc`
  );
  return list.map(toWaterPoint);
}

export async function getWaterPoint(id: string): Promise<WaterPoint | null> {
  const row = await one<WaterPointRow>(`select * from water_points where id = $1 limit 1`, [id]);
  return row ? toWaterPoint(row) : null;
}

// ---------------------------------------------------------------------------
// Notifications
// ---------------------------------------------------------------------------

type NotificationRow = {
  id: number;
  title: string;
  body: string;
  tone: string;
  read: boolean;
  created_at: Date;
};

const NOTIFICATION_TONES = new Set(["alert", "progress", "done", "neutral"]);

function toNotification(row: NotificationRow): NotificationItem {
  return {
    id: row.id,
    title: row.title,
    body: row.body,
    time: relativeTime(row.created_at),
    tone: (NOTIFICATION_TONES.has(row.tone) ? row.tone : "neutral") as NotificationItem["tone"],
    unread: !row.read,
  };
}

/** Activity targeted at one user. Signed-out callers get an empty list. */
export async function listNotifications(userId: string | null): Promise<NotificationItem[]> {
  if (!userId) return [];
  const list = await rows<NotificationRow>(
    `select id, title, body, tone, read, created_at
       from notifications
      where user_id = $1
      order by created_at desc
      limit 100`,
    [userId]
  );
  return list.map(toNotification);
}

// ---------------------------------------------------------------------------
// People
// ---------------------------------------------------------------------------

type TechnicianRow = {
  user_id: string;
  name: string;
  zone: string | null;
  active: number;
  verified: number;
  avg_hours: number | null;
};

export type TechnicianWithId = Technician & { userId: string; verified: number };

export async function listTechnicians(): Promise<TechnicianWithId[]> {
  const list = await rows<TechnicianRow>(
    `select p.user_id, p.name, p.zone,
            (select count(*) from tickets t
              where t.assignee_id = p.user_id and t.status <> 'verified')::int as active,
            (select count(*) from tickets t
              where t.assignee_id = p.user_id and t.status = 'verified')::int as verified,
            (select avg(extract(epoch from (t.verified_at - t.created_at)) / 3600)
               from tickets t
              where t.assignee_id = p.user_id and t.verified_at is not null) as avg_hours
       from profiles p
      where p.role = 'technician'
      order by p.name asc`
  );

  return list.map((t) => ({
    userId: t.user_id,
    initials: initialsOf(t.name),
    name: t.name,
    zone: t.zone ?? "Unzoned",
    active: t.active,
    verified: t.verified,
    avg: t.avg_hours === null ? "—" : formatDuration(t.avg_hours),
    status: t.active > 0 ? "On job" : "Available",
    phone: "",
  }));
}

export async function listDirectoryUsers(): Promise<DirectoryUser[]> {
  const list = await rows<{
    name: string;
    email: string;
    role: string;
    org: string | null;
    status: string;
    last_active_at: Date;
  }>(
    `select p.name, p.email, p.role, o.name as org, p.status, p.last_active_at
       from profiles p
       left join organisations o on o.id = p.organisation_id
      order by p.created_at desc`
  );

  const labelById = new Map<string, string>(roles.map((r) => [r.id, r.label]));
  return list.map((u) => ({
    name: u.name,
    email: u.email,
    role: labelById.get(u.role) ?? u.role,
    org: u.org ?? "No organisation",
    status: u.status,
    last: relativeTime(u.last_active_at),
  }));
}

// ---------------------------------------------------------------------------
// Organisations
// ---------------------------------------------------------------------------

type OrganisationRow = {
  id: string;
  name: string;
  type: string;
  city: string;
  status: string;
  joined_at: Date;
  zones: number;
  points: number;
  open_tickets: number;
};

export async function listOrganisations(): Promise<Organisation[]> {
  const list = await rows<OrganisationRow>(
    `select o.id, o.name, o.type, o.city, o.status, o.joined_at,
            (select count(distinct w.zone) from water_points w where w.organisation_id = o.id)::int as zones,
            (select count(*) from water_points w where w.organisation_id = o.id)::int as points,
            (select count(*) from tickets t
               join water_points w on w.id = t.water_point_id
              where w.organisation_id = o.id and t.status <> 'verified')::int as open_tickets
       from organisations o
      order by o.joined_at asc`
  );

  return list.map((o) => ({
    name: o.name,
    type: o.type,
    city: o.city,
    zones: o.zones,
    points: o.points,
    openTickets: o.open_tickets,
    status: o.status,
    joined: formatDate(o.joined_at),
  }));
}

// ---------------------------------------------------------------------------
// Demo requests (marketing "book a walkthrough" form)
// ---------------------------------------------------------------------------

export type DemoRequest = {
  id: number;
  name: string;
  email: string;
  organisation: string | null;
  points: string | null;
  interests: string[];
  notes: string | null;
  createdAt: Date;
};

export async function listDemoRequests(limit = 8): Promise<DemoRequest[]> {
  const list = await rows<{
    id: number;
    name: string;
    email: string;
    organisation: string | null;
    points: string | null;
    interests: string[] | null;
    notes: string | null;
    created_at: Date;
  }>(
    `select id, name, email, organisation, points, interests, notes, created_at
       from demo_requests
      order by created_at desc
      limit $1`,
    [limit]
  );

  return list.map((r) => ({
    id: r.id,
    name: r.name,
    email: r.email,
    organisation: r.organisation,
    points: r.points,
    interests: r.interests ?? [],
    notes: r.notes,
    createdAt: r.created_at,
  }));
}

// ---------------------------------------------------------------------------
// Aggregates
// ---------------------------------------------------------------------------

export type PlatformStats = {
  totalTickets: number;
  openTickets: number;
  overdue: number;
  highPriorityOpen: number;
  verified: number;
  geminiReads: number;
  medianFixHours: number | null;
  totalPoints: number;
  pointsOnline: number;
  totalOrgs: number;
  totalZones: number;
  totalTechnicians: number;
  totalUsers: number;
};

export async function getStats(): Promise<PlatformStats> {
  const [ticketsRow, pointsRow, platformRow, medianRow] = await Promise.all([
    one<{
      total: number;
      open: number;
      overdue: number;
      high_open: number;
      verified: number;
      gemini: number;
    }>(
      `select count(*)::int as total,
              (count(*) filter (where status <> 'verified'))::int as open,
              (count(*) filter (where status <> 'verified'
                   and created_at + make_interval(hours => sla_hours) < now()))::int as overdue,
              (count(*) filter (where priority = 'High' and status <> 'verified'))::int as high_open,
              (count(*) filter (where status = 'verified'))::int as verified,
              (count(*) filter (where gemini_suggestion is not null))::int as gemini
         from tickets`
    ),
    one<{ total: number; online: number }>(
      `select count(*)::int as total,
              (count(*) filter (where status = 'Flowing'))::int as online
         from water_points`
    ),
    one<{ orgs: number; zones: number; technicians: number; users: number }>(
      `select (select count(*) from organisations)::int as orgs,
              (select count(distinct zone) from water_points)::int as zones,
              (select count(*) from profiles where role = 'technician')::int as technicians,
              (select count(*) from profiles)::int as users`
    ),
    one<{ median: number | null }>(
      `select (percentile_cont(0.5) within group
                (order by extract(epoch from (verified_at - created_at)) / 3600))::float as median
         from tickets where verified_at is not null`
    ),
  ]);

  return {
    totalTickets: ticketsRow?.total ?? 0,
    openTickets: ticketsRow?.open ?? 0,
    overdue: ticketsRow?.overdue ?? 0,
    highPriorityOpen: ticketsRow?.high_open ?? 0,
    verified: ticketsRow?.verified ?? 0,
    geminiReads: ticketsRow?.gemini ?? 0,
    medianFixHours: medianRow?.median ?? null,
    totalPoints: pointsRow?.total ?? 0,
    pointsOnline: pointsRow?.online ?? 0,
    totalOrgs: platformRow?.orgs ?? 0,
    totalZones: platformRow?.zones ?? 0,
    totalTechnicians: platformRow?.technicians ?? 0,
    totalUsers: platformRow?.users ?? 0,
  };
}

const BREAKDOWN_COLORS = ["bg-coral", "bg-azure", "bg-mint", "bg-amber", "bg-ocean", "bg-sky"];

/** What breaks most — fault counts by category with share of the total. */
export async function getFaultBreakdown(): Promise<FaultBreakdownItem[]> {
  const list = await rows<{ label: string; count: number }>(
    `select category as label, count(*)::int as count
       from tickets
      group by category
      order by count desc, category asc`
  );
  const total = list.reduce((sum, item) => sum + item.count, 0);
  if (total === 0) return [];
  return list.map((item, index) => ({
    label: item.label,
    count: item.count,
    pct: Math.round((item.count / total) * 100),
    color: BREAKDOWN_COLORS[index % BREAKDOWN_COLORS.length],
  }));
}

/** Zone-by-zone view of volume, open work, repair speed, and online points. */
export async function getZonePerformance(): Promise<ZonePerformance[]> {
  const [zoneRows, medianRows] = await Promise.all([
    rows<{ zone: string; points: number; online_points: number; open_tickets: number }>(
      `select p.zone,
              count(*)::int as points,
              (count(*) filter (where p.status = 'Flowing'))::int as online_points,
              (select count(*) from tickets t
                where t.zone = p.zone and t.status <> 'verified')::int as open_tickets
         from water_points p
        group by p.zone
        order by p.zone asc`
    ),
    rows<{ zone: string; median: number | null }>(
      `select zone,
              (percentile_cont(0.5) within group
                (order by extract(epoch from (verified_at - created_at)) / 3600))::float as median
         from tickets
        where verified_at is not null
        group by zone`
    ),
  ]);

  const medianByZone = new Map(medianRows.map((m) => [m.zone, m.median]));

  return zoneRows.map((z) => {
    const median = medianByZone.get(z.zone) ?? null;
    const onlinePct = z.points === 0 ? 0 : Math.round((z.online_points / z.points) * 100);
    return {
      zone: z.zone,
      points: z.points,
      open: z.open_tickets,
      median: median === null ? "—" : `${median.toFixed(1)}h`,
      online: `${onlinePct}%`,
    };
  });
}

/** Points with 3+ repairs — preventive-maintenance candidates. */
export type RepeatFaultPoint = {
  id: string;
  zone: string;
  name: string;
  repairs: number;
  status: string;
  category: string;
  suggestion: string;
};

export async function listRepeatFaultPoints(): Promise<RepeatFaultPoint[]> {
  return rows<RepeatFaultPoint>(
    `select p.id, p.zone, p.name, p.repairs, p.status,
            coalesce((select t.category from tickets t
                       where t.water_point_id = p.id
                       order by t.created_at desc limit 1), 'Repeat fault') as category,
            coalesce((select t.gemini_suggestion from tickets t
                       where t.water_point_id = p.id
                       order by t.created_at desc limit 1), '') as suggestion
       from water_points p
      where p.repairs >= 3
      order by p.repairs desc
      limit 8`
  );
}

/** Weekly median repair time, for the manager trend chart. */
export async function getRepairTrend(): Promise<{ week: string; hours: number }[]> {
  const list = await rows<{ week: string; hours: number | null }>(
    `select to_char(date_trunc('week', verified_at), 'DD Mon') as week,
            avg(extract(epoch from (verified_at - created_at)) / 3600)::float as hours
       from tickets
      where verified_at is not null
        and verified_at > now() - interval '12 weeks'
      group by date_trunc('week', verified_at)
      order by date_trunc('week', verified_at) asc`
  );
  return list
    .filter((w) => w.hours !== null)
    .map((w) => ({ week: w.week, hours: Number(w.hours) }));
}

export type TechnicianStats = {
  assignedToday: number;
  verifiedThisWeek: number;
  avgRepairHours: number | null;
  overdue: number;
  zonesCovered: number;
};

/** Personal workload numbers for one technician's dashboard. */
export async function getTechnicianStats(userId: string): Promise<TechnicianStats> {
  const row = await one<{
    assigned_today: number;
    verified_week: number;
    avg_hours: number | null;
    overdue: number;
    zones: number;
  }>(
    `select (select count(*) from tickets t
              where t.assignee_id = $1 and t.created_at > date_trunc('day', now()))::int as assigned_today,
            (select count(*) from tickets t
              where t.assignee_id = $1 and t.verified_at > now() - interval '7 days')::int as verified_week,
            (select avg(extract(epoch from (t.verified_at - t.created_at)) / 3600)
               from tickets t
              where t.assignee_id = $1 and t.verified_at is not null)::float as avg_hours,
            (select count(*) from tickets t
              where t.assignee_id = $1 and t.status <> 'verified'
                and t.created_at + make_interval(hours => t.sla_hours) < now())::int as overdue,
            (select count(distinct t.zone) from tickets t where t.assignee_id = $1)::int as zones`,
    [userId]
  );

  return {
    assignedToday: row?.assigned_today ?? 0,
    verifiedThisWeek: row?.verified_week ?? 0,
    avgRepairHours: row?.avg_hours ?? null,
    overdue: row?.overdue ?? 0,
    zonesCovered: row?.zones ?? 0,
  };
}

/** The job a technician is currently working, if any. */
export async function getActiveTechnicianJob(userId: string): Promise<Ticket | null> {
  const row = await one<TicketRow>(
    `${TICKET_SELECT}
      where t.assignee_id = $1
        and t.status in ('assigned', 'on-site', 'in-repair')
      order by case t.status when 'in-repair' then 0 when 'on-site' then 1 else 2 end,
               t.created_at asc
      limit 1`,
    [userId]
  );
  if (!row) return null;
  const events = await eventsFor([row.id]);
  return toTicket(row, events.get(row.id) ?? []);
}


