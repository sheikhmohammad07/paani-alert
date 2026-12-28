import { redirect } from "next/navigation";
import { getSessionProfile } from "@/lib/db/session";
import { getRole, type RoleId } from "@/lib/mock-data";

/**
 * Server-side route guard. Resolves the signed-in member's role and sends
 * anyone without clearance back to their own workspace.
 *
 * Call it at the top of a server component that sits inside `<Suspense>`,
 * because it reads cookies. It throws on redirect, so never wrap it in
 * try/catch.
 */
export async function requireRole(...allowed: RoleId[]): Promise<RoleId> {
  const session = await getSessionProfile();
  if (!session) redirect("/login");

  const role = (session.profile?.role ?? "reporter") as RoleId;
  if (!allowed.includes(role)) redirect(getRole(role).home);
  return role;
}

/** Roles that may open each privileged area of the workspace. */
export const ROUTE_ROLES = {
  manager: ["manager", "super-admin"],
  coordinator: ["coordinator", "manager", "super-admin"],
  technician: ["technician", "super-admin"],
  superAdmin: ["super-admin"],
} as const satisfies Record<string, readonly RoleId[]>;
