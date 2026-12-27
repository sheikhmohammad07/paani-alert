import { Suspense } from "react";
import { AppShell } from "@/components/app/AppShell";
import { AppShellSkeleton } from "@/components/app/Loading";
import { UnreadBadge } from "@/components/app/UnreadBadge";

export default function AppLayout({ children }: LayoutProps<"/">) {
  // AppShell reads usePathname(), which cannot resolve while prerendering
  // routes whose params are only known at request time. Suspense keeps the
  // static shell prerenderable and streams the real navigation in.
  // UnreadBadge is a server component passed through as a prop so the shell
  // itself never touches the database.
  return (
    <Suspense fallback={<AppShellSkeleton />}>
      <AppShell
        badge={
          <Suspense fallback={null}>
            <UnreadBadge />
          </Suspense>
        }
      >
        {children}
      </AppShell>
    </Suspense>
  );
}
