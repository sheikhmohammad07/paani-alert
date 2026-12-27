import { Suspense } from "react";
import { ScreenSkeleton } from "@/components/app/Loading";
import { CoordinatorQueueView } from "@/components/app/CoordinatorQueueView";
import { listTechnicians, listTickets } from "@/lib/db/queries";

export default function CoordinatorQueuePage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <CoordinatorQueue />
    </Suspense>
  );
}

async function CoordinatorQueue() {
  const [tickets, technicians] = await Promise.all([listTickets(), listTechnicians()]);
  return <CoordinatorQueueView tickets={tickets} technicians={technicians} />;
}
