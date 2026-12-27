"use server";

import { revalidatePath } from "next/cache";
import { pool } from "@/lib/db";
import { getSessionProfile, ensureOrganisation } from "@/lib/db/session";
import { getTicket, timelineStepFor } from "@/lib/db/queries";
import { photoAsBase64, storePhoto } from "@/lib/photos";
import { suggestFault } from "@/lib/gemini";
import type { RoleId, Ticket, TicketStatus } from "@/lib/mock-data";

/**
 * Every write in Paani Alert. Each action authenticates through Neon Auth,
 * validates its input, writes to Neon Postgres, records a ticket event where
 * relevant, and revalidates the routes that read the changed rows.
 */

export type ActionResult<T = unknown> =
  | { ok: true; data: T }
  | { ok: false; error: string };

function fail(error: string): ActionResult<never> {
  return { ok: false, error };
}

/**
 * Look up a ticket by its public ID for the reporter tracking screen.
 * The ID is the only input; everything else is read from the database.
 */
export async function findTicket(id: string): Promise<Ticket | null> {
  const clean = id.trim();
  if (!clean || clean.length > 40) return null;
  return getTicket(clean);
}

const HIGH_PRIORITY_FAULTS = new Set(["No water", "Pump not working", "Dirty water"]);

// ---------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------

async function requireSession() {
  const session = await getSessionProfile();
  if (!session) return null;
  return session;
}

async function requireRole(allowed: RoleId[]) {
  const session = await requireSession();
  if (!session) return { session: null, error: "Sign in to continue." };
  const role = (session.profile?.role ?? "reporter") as RoleId;
  if (!allowed.includes(role)) {
    return { session: null, error: "Your role does not allow this action." };
  }
  return { session, error: null };
}

async function nextId(sequence: "ticket_seq" | "point_seq", prefix: string): Promise<string> {
  const res = await pool.query(`select nextval($1::regclass) as n`, [sequence]);
  return `${prefix}-${String(Number(res.rows[0].n)).padStart(4, "0")}`;
}

async function addEvent(
  ticketId: string,
  title: string,
  detail: string,
  state: "done" | "current" | "pending" = "done"
) {
  await pool.query(
    `insert into ticket_events (ticket_id, title, detail, state)
     values ($1, $2, $3, $4)`,
    [ticketId, title, detail.slice(0, 500), state]
  );
}

/** Fan a notification out to a set of workspace users. */
async function notify(userIds: string[], title: string, body: string, tone: string) {
  const unique = Array.from(new Set(userIds.filter(Boolean)));
  if (unique.length === 0) return;
  await pool.query(
    `insert into notifications (user_id, title, body, tone)
     select u, $2, $3, $4 from unnest($1::uuid[]) as u`,
    [unique, title, body.slice(0, 400), tone]
  );
}

async function userIdsForRoles(roles: RoleId[]): Promise<string[]> {
  const res = await pool.query<{ user_id: string }>(
    `select user_id from profiles where role = any($1::text[])`,
    [roles]
  );
  return res.rows.map((r) => r.user_id);
}

function revalidateTicket(ticketId: string) {
  revalidatePath(`/app/tickets/${ticketId}`);
  revalidatePath("/app/tickets");
  revalidatePath("/app/coordinator");
  revalidatePath("/app/manager");
  revalidatePath("/app/technician");
  revalidatePath("/app/technician/active");
  revalidatePath("/app/notifications");
  revalidatePath("/app");
}

// ---------------------------------------------------------------------------
// Reports
// ---------------------------------------------------------------------------

export type ReportState = {
  ticketId?: string;
  suggestion?: string | null;
  error?: string;
};

/**
 * Creates a water point (when the reporter is registering a new one), stores
 * the photo, runs the optional Gemini suggestion, and opens a ticket.
 */
export async function submitReport(prev: ReportState, formData: FormData): Promise<ReportState> {
  const category = String(formData.get("category") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const pointId = String(formData.get("pointId") ?? "").trim();
  const pointName = String(formData.get("pointName") ?? "").trim();
  const pointZone = String(formData.get("pointZone") ?? "").trim();
  const reporterName = String(formData.get("reporterName") ?? "").trim();
  const reporterPhone = String(formData.get("reporterPhone") ?? "").trim();
  const photo = formData.get("photo");

  if (!category) return { error: "Choose the fault that best matches what you see." };
  if (description.length < 10) {
    return { error: "Add a sentence or two describing the problem (at least 10 characters)." };
  }
  if (!pointId && (!pointName || !pointZone)) {
    return { error: "Pick an existing water point, or give the new point a name and zone." };
  }

  let stored: { url: string | null; base64: string | null; mimeType: string | null } = {
    url: null,
    base64: null,
    mimeType: null,
  };
  if (photo instanceof File && photo.size > 0) {
    try {
      const saved = await storePhoto(photo);
      const raw = await photoAsBase64(photo);
      stored = { url: saved.url, base64: raw.base64, mimeType: raw.mimeType };
    } catch (err) {
      return { error: err instanceof Error ? err.message : "The photo could not be stored." };
    }
  }

  const suggestion = await suggestFault(
    stored.base64 ? { base64: stored.base64, mimeType: stored.mimeType! } : null,
    description
  );

  const session = await getSessionProfile();
  const profile = session?.profile ?? null;
  const organisationId = profile?.organisationId ?? null;

  let waterPointId = pointId;
  if (!waterPointId) {
    waterPointId = await nextId("point_seq", "WP");
    await pool.query(
      `insert into water_points (id, organisation_id, zone, name, type, status, qr_code, last_check_at)
       values ($1, $2, $3, $4, 'Public tap', 'Fault', $5, now())`,
      [waterPointId, organisationId, pointZone.slice(0, 60), pointName.slice(0, 80), `PAANI-${waterPointId}`]
    );
  } else {
    const exists = await pool.query(`select id from water_points where id = $1 limit 1`, [
      waterPointId,
    ]);
    if (!exists.rows[0]) return { error: "That water point no longer exists. Refresh and try again." };
    await pool.query(
      `update water_points set status = 'Fault', last_check_at = now() where id = $1`,
      [waterPointId]
    );
  }

  const pointRow = await pool.query<{ zone: string }>(
    `select zone from water_points where id = $1`,
    [waterPointId]
  );
  const zone = pointRow.rows[0]?.zone ?? (pointZone || "Unzoned");

  const priority = HIGH_PRIORITY_FAULTS.has(category) ? "High" : "Medium";
  const slaHours = priority === "High" ? 4 : 8;
  const ticketId = await nextId("ticket_seq", "PA");

  await pool.query(
    `insert into tickets
       (id, water_point_id, zone, category, priority, status, reporter_name, reporter_phone,
        note, photo_url, gemini_suggestion, gemini_confidence, parts, sla_hours)
     values ($1, $2, $3, $4, $5, 'new', $6, $7, $8, $9, $10, $11, $12, $13)`,
    [
      ticketId,
      waterPointId,
      zone,
      category,
      priority,
      reporterName.slice(0, 80) || null,
      reporterPhone.slice(0, 40) || null,
      description.slice(0, 1000),
      stored.url,
      suggestion?.suggestion ?? null,
      suggestion?.confidence ?? null,
      suggestion?.parts ?? null,
      slaHours,
    ]
  );

  await addEvent(ticketId, "Report received", "Photo and description logged from the QR or map report.", "current");

  const coordinators = await userIdsForRoles(["coordinator", "manager", "super-admin"]);
  await notify(
    coordinators,
    `New ${priority.toLowerCase()} priority report · ${ticketId}`,
    `${category} at ${waterPointId} in ${zone}.`,
    "alert"
  );

  revalidateTicket(ticketId);
  revalidatePath("/app/water-points");
  return {
    ticketId,
    suggestion: suggestion ? `${suggestion.suggestion} · ${suggestion.confidence}% match` : null,
  };
}

// ---------------------------------------------------------------------------
// Assignment
// ---------------------------------------------------------------------------

const ASSIGN_ROLES: RoleId[] = ["coordinator", "manager", "super-admin"];
const ADVANCE_ROLES: RoleId[] = ["coordinator", "manager", "technician", "super-admin"];

export async function assignTicket(
  ticketId: string,
  technicianUserId: string
): Promise<ActionResult<{ assignee: string }>> {
  const { session, error } = await requireRole(ASSIGN_ROLES);
  if (!session || error) return fail(error ?? "Sign in to continue.");

  const ticket = await pool.query<{ status: string }>(
    `select status from tickets where id = $1 limit 1`,
    [ticketId]
  );
  if (!ticket.rows[0]) return fail("That ticket no longer exists.");

  const tech = await pool.query<{ name: string; role: string }>(
    `select name, role from profiles where user_id = $1 limit 1`,
    [technicianUserId]
  );
  if (!tech.rows[0]) return fail("Choose a technician from the list.");
  if (tech.rows[0].role !== "technician") return fail("That account is not a field technician.");

  await pool.query(
    `update tickets
        set assignee_id = $2,
            status = case when status in ('new', 'triage') then 'assigned' else status end,
            updated_at = now()
      where id = $1`,
    [ticketId, technicianUserId]
  );

  await addEvent(
    ticketId,
    "Technician assigned",
    `${tech.rows[0].name} was assigned the repair.`,
    "done"
  );

  await notify(
    [technicianUserId],
    `Repair assigned · ${ticketId}`,
    `${tech.rows[0].name}, a new repair job is waiting in your queue.`,
    "progress"
  );

  revalidateTicket(ticketId);
  return { ok: true, data: { assignee: tech.rows[0].name } };
}

// ---------------------------------------------------------------------------
// Status transitions
// ---------------------------------------------------------------------------

const ALLOWED_TRANSITIONS: Record<TicketStatus, TicketStatus[]> = {
  new: ["triage"],
  triage: ["assigned", "new"],
  assigned: ["on-site", "triage"],
  "on-site": ["in-repair", "assigned"],
  "in-repair": ["verified", "on-site"],
  verified: [],
};

export async function advanceTicketStatus(
  ticketId: string,
  next: TicketStatus
): Promise<ActionResult<{ status: TicketStatus }>> {
  const { session, error } = await requireRole(ADVANCE_ROLES);
  if (!session || error) return fail(error ?? "Sign in to continue.");

  const ticket = await pool.query<{
    status: string;
    assignee_id: string | null;
    water_point_id: string;
  }>(`select status, assignee_id, water_point_id from tickets where id = $1 limit 1`, [ticketId]);
  const row = ticket.rows[0];
  if (!row) return fail("That ticket no longer exists.");

  const role = (session.profile?.role ?? "reporter") as RoleId;
  if (role === "technician" && row.assignee_id !== session.user.id) {
    return fail("Only the assigned technician can update this job.");
  }

  const current = row.status as TicketStatus;
  if (!ALLOWED_TRANSITIONS[current].includes(next)) {
    return fail(`A ticket cannot move from ${current} to ${next}.`);
  }

  const verifying = next === "verified";
  await pool.query(
    `update tickets
        set status = $2,
            verified_at = case when $3::boolean then now() else verified_at end,
            updated_at = now()
      where id = $1`,
    [ticketId, next, verifying]
  );

  if (verifying) {
    await pool.query(
      `update water_points
          set repairs = repairs + 1, status = 'Flowing', last_check_at = now()
        where id = $1`,
      [row.water_point_id]
    );
  } else if (next === "on-site" || next === "in-repair") {
    await pool.query(`update water_points set status = 'In repair' where id = $1`, [
      row.water_point_id,
    ]);
  }

  const step = timelineStepFor(next);
  await addEvent(ticketId, step.title, step.detail, verifying ? "done" : "current");

  const targets = [row.assignee_id, session.user.id].filter(Boolean) as string[];
  await notify(
    targets,
    `${step.title} · ${ticketId}`,
    `${row.water_point_id} moved to ${next}.`,
    verifying ? "done" : "progress"
  );

  revalidateTicket(ticketId);
  revalidatePath("/app/water-points");
  return { ok: true, data: { status: next } };
}

// ---------------------------------------------------------------------------
// Notes
// ---------------------------------------------------------------------------

export async function addTicketNote(
  ticketId: string,
  note: string,
  title = "Field note"
): Promise<ActionResult> {
  const session = await requireSession();
  if (!session) return fail("Sign in to continue.");

  const clean = note.trim();
  if (clean.length < 2) return fail("Write a short note before saving.");

  const exists = await pool.query(`select id from tickets where id = $1 limit 1`, [ticketId]);
  if (!exists.rows[0]) return fail("That ticket no longer exists.");

  await addEvent(ticketId, title.slice(0, 60), clean, "current");
  await pool.query(`update tickets set updated_at = now() where id = $1`, [ticketId]);

  revalidateTicket(ticketId);
  return { ok: true, data: undefined };
}

/** Attach the after-photo a technician captures once the water flow is restored. */
export async function uploadRepairPhoto(
  ticketId: string,
  photo: File
): Promise<ActionResult<{ url: string }>> {
  const session = await requireSession();
  if (!session) return fail("Sign in to continue.");

  const exists = await pool.query(`select id from tickets where id = $1 limit 1`, [ticketId]);
  if (!exists.rows[0]) return fail("That ticket no longer exists.");

  let url: string;
  try {
    const stored = await storePhoto(photo);
    url = stored.url;
  } catch (err) {
    return fail(err instanceof Error ? err.message : "The photo could not be stored.");
  }

  await pool.query(
    `update tickets set after_photo_url = $2, updated_at = now() where id = $1`,
    [ticketId, url]
  );
  await addEvent(ticketId, "Repair photo", "Technician attached an after-photo of the restored flow.", "done");

  revalidateTicket(ticketId);
  return { ok: true, data: { url } };
}

// ---------------------------------------------------------------------------
// Water points & organisations
// ---------------------------------------------------------------------------

export type CreatePointState = { id?: string; error?: string };

export async function createWaterPoint(
  _prev: CreatePointState,
  formData: FormData
): Promise<CreatePointState> {
  const { session, error } = await requireRole(["super-admin", "manager", "coordinator"]);
  if (!session || error) return { error: error ?? "Sign in to continue." };

  const name = String(formData.get("name") ?? "").trim();
  const zone = String(formData.get("zone") ?? "").trim();
  const type = String(formData.get("type") ?? "").trim() || "Public tap";
  if (!name || !zone) return { error: "Water point name and zone are both required." };

  const id = await nextId("point_seq", "WP");
  await pool.query(
    `insert into water_points (id, organisation_id, zone, name, type, status, qr_code)
     values ($1, $2, $3, $4, $5, 'Flowing', $6)`,
    [id, session.profile?.organisationId ?? null, zone.slice(0, 60), name.slice(0, 80), type.slice(0, 40), `PAANI-${id}`]
  );

  revalidatePath("/app/water-points");
  revalidatePath("/app/super-admin");
  return { id };
}

export type CreateOrgState = { id?: string; error?: string };

export async function createOrganisation(
  _prev: CreateOrgState,
  formData: FormData
): Promise<CreateOrgState> {
  const { session, error } = await requireRole(["super-admin"]);
  if (!session || error) return { error: error ?? "Sign in to continue." };

  const name = String(formData.get("name") ?? "").trim();
  const type = String(formData.get("type") ?? "").trim() || "NGO network";
  const city = String(formData.get("city") ?? "").trim();
  if (!name || !city) return { error: "Organisation name and city are both required." };

  const id = await ensureOrganisation(name);
  if (!id) return { error: "Could not create that organisation." };
  await pool.query(`update organisations set type = $2, city = $3 where id = $1`, [
    id,
    type.slice(0, 60),
    city.slice(0, 60),
  ]);

  revalidatePath("/app/super-admin/organisations");
  revalidatePath("/app/super-admin");
  revalidatePath("/app/super-admin/users");
  return { id };
}

// ---------------------------------------------------------------------------
// Notifications
// ---------------------------------------------------------------------------

export async function markAllNotificationsRead(): Promise<ActionResult<{ count: number }>> {
  const session = await requireSession();
  if (!session) return fail("Sign in to continue.");

  const res = await pool.query(
    `update notifications set read = true where user_id = $1 and read = false`,
    [session.user.id]
  );

  revalidatePath("/app/notifications");
  revalidatePath("/app");
  return { ok: true, data: { count: res.rowCount ?? 0 } };
}

export async function setNotificationRead(
  notificationId: number,
  read: boolean
): Promise<ActionResult> {
  const session = await requireSession();
  if (!session) return fail("Sign in to continue.");

  await pool.query(`update notifications set read = $3 where id = $1 and user_id = $2`, [
    notificationId,
    session.user.id,
    read,
  ]);

  revalidatePath("/app/notifications");
  revalidatePath("/app");
  return { ok: true, data: undefined };
}
