import { Suspense } from "react";
import { ScreenSkeleton } from "@/components/app/Loading";
import { NotificationsView } from "@/components/app/NotificationsView";
import { listNotifications } from "@/lib/db/queries";
import { getSessionUser } from "@/lib/db/session";

export default function NotificationsPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <NotificationsLoader />
    </Suspense>
  );
}

async function NotificationsLoader() {
  const user = await getSessionUser();
  const notifications = await listNotifications(user?.id ?? null);
  return <NotificationsView notifications={notifications} />;
}
