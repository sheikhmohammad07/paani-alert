import { Suspense } from "react";
import { ScreenSkeleton } from "@/components/app/Loading";
import { UsersDirectoryView } from "@/components/app/UsersDirectoryView";
import { listDirectoryUsers, listOrganisations } from "@/lib/db/queries";

export default function UsersDirectoryPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <UsersDirectoryLoader />
    </Suspense>
  );
}

async function UsersDirectoryLoader() {
  const [users, organisations] = await Promise.all([listDirectoryUsers(), listOrganisations()]);
  return <UsersDirectoryView users={users} organisations={organisations} />;
}
