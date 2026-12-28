import { Suspense } from "react";
import { ScreenSkeleton } from "@/components/app/Loading";
import { UsersDirectoryView } from "@/components/app/UsersDirectoryView";
import { listDirectoryUsers } from "@/lib/db/queries";
import { requireRole, ROUTE_ROLES } from "@/lib/db/guards";

export default function UsersDirectoryPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <UsersDirectoryLoader />
    </Suspense>
  );
}

async function UsersDirectoryLoader() {
  await requireRole(...ROUTE_ROLES.superAdmin);
  const users = await listDirectoryUsers();
  return <UsersDirectoryView users={users} />;
}
