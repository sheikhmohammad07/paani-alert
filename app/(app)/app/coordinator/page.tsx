import { Suspense } from "react";
import { ScreenSkeleton } from "@/components/app/Loading";
import { CoordinatorQueueView } from "@/components/app/CoordinatorQueueView";
import { listTechnicians, listTickets } from "@/lib/db/queries";
import { requireRole, ROUTE_ROLES } from "@/lib/db/guards";

export default function CoordinatorQueuePage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <CoordinatorQueue />
    </Suspense>
  );
}

async function CoordinatorQueue() {
  await requireRole(...ROUTE_ROLES.coordinator);
  const [tickets, technicians] = await Promise.all([listTickets(), listTechnicians()]);
  return <CoordinatorQueueView tickets={tickets} technicians={technicians} />;
}
