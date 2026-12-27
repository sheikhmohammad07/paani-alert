import { eq } from "drizzle-orm";
import { auth } from "@/lib/auth/server";
import { db, pool } from "@/lib/db";
import { organisations, profiles, type Profile } from "@/lib/db/schema";
import type { RoleId } from "@/lib/mock-data";

export type SessionUser = { id: string; name: string; email: string };

/** The signed-in Neon Auth user, or null. Safe to call from any server code. */
export async function getSessionUser(): Promise<SessionUser | null> {
  try {
    const { data } = await auth.getSession();
    if (!data?.user) return null;
    return {
      id: data.user.id,
      name: data.user.name ?? "",
      email: data.user.email ?? "",
    };
  } catch {
    return null;
  }
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

/** Find (or create) an organisation by display name. */
export async function ensureOrganisation(name: string): Promise<string | null> {
  const clean = name.trim();
  if (!clean) return null;

  const existing = await db
    .select({ id: organisations.id })
    .from(organisations)
    .where(eq(organisations.name, clean))
    .limit(1);
  if (existing[0]) return existing[0].id;

  const base = slugify(clean) || "organisation";
  let id = base;
  for (let attempt = 1; attempt < 50; attempt++) {
    const clash = await db
      .select({ id: organisations.id })
      .from(organisations)
      .where(eq(organisations.id, id))
      .limit(1);
    if (!clash[0]) break;
    id = `${base}-${attempt + 1}`;
  }

  await db.insert(organisations).values({ id, name: clean, type: "NGO network", city: "Karachi" });
  return id;
}

export type ProfileDefaults = {
  role?: RoleId;
  organisationName?: string;
  name?: string;
  zone?: string;
};

/**
 * Load the workspace profile for a session user, creating a reporter profile
 * on first sign-in so every screen has a row to read from.
 */
export async function ensureProfile(
  user: SessionUser,
  defaults: ProfileDefaults = {}
): Promise<Profile | null> {
  const existing = await db
    .select()
    .from(profiles)
    .where(eq(profiles.userId, user.id))
    .limit(1);
  if (existing[0]) return existing[0];

  const organisationId = defaults.organisationName
    ? await ensureOrganisation(defaults.organisationName)
    : null;

  const [created] = await db
    .insert(profiles)
    .values({
      userId: user.id,
      name: defaults.name?.trim() || user.name || user.email,
      email: user.email,
      role: defaults.role ?? "reporter",
      organisationId,
      zone: defaults.zone ?? null,
    })
    .returning();

  return created ?? null;
}

/** Session user + profile in one call. Returns null when signed out. */
export async function getSessionProfile(): Promise<{
  user: SessionUser;
  profile: Profile | null;
} | null> {
  const user = await getSessionUser();
  if (!user) return null;
  const profile = await ensureProfile(user);
  return { user, profile };
}

/** Bump the profile's last-seen timestamp. Best effort — never throws. */
export async function touchProfile(userId: string): Promise<void> {
  try {
    await pool.query(
      `update profiles set last_active_at = now() where user_id = $1`,
      [userId]
    );
  } catch {
    // ignore — presence tracking must not break a page render
  }
}
