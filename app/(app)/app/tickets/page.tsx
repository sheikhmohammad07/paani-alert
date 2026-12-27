import { Suspense } from "react";
import { ScreenSkeleton } from "@/components/app/Loading";
import { TicketsView } from "@/components/app/TicketsView";
import { listTickets } from "@/lib/db/queries";

export default function AllTicketsPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <TicketsLoader />
    </Suspense>
  );
}

async function TicketsLoader() {
  const tickets = await listTickets();
  return <TicketsView tickets={tickets} />;
}
