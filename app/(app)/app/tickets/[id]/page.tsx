import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ScreenSkeleton } from "@/components/app/Loading";
import { TicketDetailView } from "@/components/app/TicketDetailView";
import { getTicket, getWaterPoint, listTechnicians } from "@/lib/db/queries";

async function TicketDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ticket = await getTicket(id);
  if (!ticket) notFound();

  const [point, technicians] = await Promise.all([
    getWaterPoint(ticket.pointId),
    listTechnicians(),
  ]);

  return <TicketDetailView ticket={ticket} point={point} technicians={technicians} />;
}

export default function TicketDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <TicketDetail params={params} />
    </Suspense>
  );
}
