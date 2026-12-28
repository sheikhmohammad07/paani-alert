"use server";

import { revalidatePath } from "next/cache";
import { pool } from "@/lib/db";
import { ensureOrganisation, getSessionUser } from "@/lib/db/session";
import type { RoleId } from "@/lib/mock-data";

const VALID_ROLES: RoleId[] = [
  "super-admin",
  "manager",
  "coordinator",
  "technician",
  "reporter",
];

export type ProfileSyncResult = { ok: boolean; error?: string };

/**
 * Writes the role, organisation, and name chosen at sign-up onto the workspace
 * profile. Called once from the signup screen; safe to call again (it upserts).
 *
 * The role only sticks on the first write — afterwards only a super-admin may
 * change it, so a signed-in member cannot promote their own account.
 */
export async function syncProfile(input: {
  role?: string;
  organisationName?: string;
  name?: string;
  zone?: string;
}): Promise<ProfileSyncResult> {
  const user = await getSessionUser();
  if (!user) return { ok: false, error: "Sign in to save your profile." };

  const existing = await pool.query<{ role: string }>(
    `select role from profiles where user_id = $1`,
    [user.id]
  );
  const currentRole = existing.rows[0]?.role as RoleId | undefined;
  const callerIsSuperAdmin = currentRole === "super-admin";

  const requestedRole = VALID_ROLES.includes(input.role as RoleId)
    ? (input.role as RoleId)
    : "reporter";
  const role = currentRole && !callerIsSuperAdmin ? currentRole : requestedRole;

  const organisationName = input.organisationName?.trim();
  const organisationId = organisationName ? await ensureOrganisation(organisationName) : null;
  const name = input.name?.trim() || user.name || user.email;
  const zone = input.zone?.trim() || null;

  await pool.query(
    `insert into profiles (user_id, name, email, role, organisation_id, zone)
     values ($1, $2, $3, $4, $5, $6)
     on conflict (user_id) do update set
       role = excluded.role,
       name = excluded.name,
       organisation_id = coalesce(excluded.organisation_id, profiles.organisation_id),
       zone = coalesce(excluded.zone, profiles.zone),
       last_active_at = now()`,
    [user.id, name.slice(0, 120), user.email, role, organisationId, zone]
  );

  revalidatePath("/app", "layout");
  return { ok: true };
}

/** Profile edits made from the settings screen. Never touches the role. */
export async function updateProfile(input: {
  name?: string;
  zone?: string;
  phone?: string;
  preferences?: Record<string, boolean>;
}): Promise<ProfileSyncResult> {
  const user = await getSessionUser();
  if (!user) return { ok: false, error: "Sign in to save your profile." };

  const name = input.name?.trim().slice(0, 120) || null;
  const zone = input.zone?.trim().slice(0, 60) || null;
  const phone = input.phone?.trim().slice(0, 40) || null;
  const preferences =
    input.preferences && typeof input.preferences === "object"
      ? JSON.stringify(input.preferences)
      : null;

  await pool.query(
    `update profiles
        set name = coalesce($2, name),
            zone = coalesce($3, zone),
            phone = coalesce($4, phone),
            preferences = coalesce($5::jsonb, preferences),
            last_active_at = now()
      where user_id = $1`,
    [user.id, name, zone, phone, preferences]
  );

  revalidatePath("/app", "layout");
  return { ok: true };
}
