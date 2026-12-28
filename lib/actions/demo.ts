"use server";

import { pool } from "@/lib/db";

/**
 * Marketing "book a walkthrough" submissions. No session is required — this is
 * the one unauthenticated write in the app, so it validates strictly and
 * stores only what the follow-up needs.
 */

export type DemoRequestState =
  | { ok: true; name: string; organisation: string }
  | { ok: false; error: string };

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export async function requestDemo(
  _prev: DemoRequestState,
  formData: FormData
): Promise<DemoRequestState> {
  const name = String(formData.get("name") ?? "").trim().slice(0, 120);
  const email = String(formData.get("email") ?? "").trim().slice(0, 200);
  const organisation = String(formData.get("organisation") ?? "").trim().slice(0, 120);
  const points = String(formData.get("points") ?? "").trim().slice(0, 40);
  const notes = String(formData.get("notes") ?? "").trim().slice(0, 2000);
  const interests = formData
    .getAll("interests")
    .map((value) => String(value).trim().slice(0, 80))
    .filter(Boolean)
    .slice(0, 8);

  if (!name) return { ok: false, error: "Add your name so we know who to greet." };
  if (!EMAIL.test(email)) {
    return { ok: false, error: "Add a valid work email so the team can follow up." };
  }

  await pool.query(
    `insert into demo_requests (name, email, organisation, points, interests, notes)
     values ($1, $2, nullif($3, ''), nullif($4, ''), $5::text[], nullif($6, ''))`,
    [name, email, organisation, points, interests, notes]
  );

  return { ok: true, name, organisation };
}
