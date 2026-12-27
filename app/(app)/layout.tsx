import { Suspense } from "react";
import { AppShell } from "@/components/app/AppShell";
import { AppShellSkeleton } from "@/components/app/Loading";

export default function AppLayout({ children }: LayoutProps<"/">) {
  // AppShell reads usePathname(), which cannot resolve while prerendering
  // routes whose params are only known at request time. Suspense keeps the
  // static shell prerenderable and streams the real navigation in.
  return (
    <Suspense fallback={<AppShellSkeleton />}>
      <AppShell>{children}</AppShell>
    </Suspense>
  );
}
