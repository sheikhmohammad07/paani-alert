import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AppShell, type ShellUser } from "@/components/app/AppShell";
import { AppShellSkeleton } from "@/components/app/Loading";
import { UnreadBadge } from "@/components/app/UnreadBadge";
import { getSessionProfile } from "@/lib/db/session";
import { initialsOf } from "@/lib/format";
import { getRole, type RoleId } from "@/lib/mock-data";

/**
 * Resolves the signed-in member once, on the server, and hands the shell their
 * real name and role so navigation matches what the account can actually reach.
 */
async function ShellLoader({ children }: { children: React.ReactNode }) {
  const session = await getSessionProfile();
  if (!session) redirect("/login");

  const role = (session.profile?.role ?? "reporter") as RoleId;
  const name = session.profile?.name || session.user.name || session.user.email;
  const user: ShellUser = {
    name,
    email: session.user.email,
    initials: initialsOf(name) || getRole(role).initials,
    role,
  };

  return (
    <AppShell
      user={user}
      badge={
        <Suspense fallback={null}>
          <UnreadBadge />
        </Suspense>
      }
    >
      {children}
    </AppShell>
  );
}

export default function AppLayout({ children }: LayoutProps<"/">) {
  // AppShell reads usePathname(), which cannot resolve while prerendering
  // routes whose params are only known at request time. Suspense keeps the
  // static shell prerenderable and streams the real navigation in.
  return (
    <Suspense fallback={<AppShellSkeleton />}>
      <ShellLoader>{children}</ShellLoader>
    </Suspense>
  );
}
