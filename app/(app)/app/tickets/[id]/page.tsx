import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ScreenSkeleton } from "@/components/app/Loading";
import { TicketDetailView, type ActivityItem } from "@/components/app/TicketDetailView";
import {
  getTicket,
  getWaterPoint,
  isTimelineStepTitle,
  listTechnicians,
  listTicketActivity,
} from "@/lib/db/queries";
import { relativeTime } from "@/lib/format";

async function TicketDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ticket = await getTicket(id);
  if (!ticket) notFound();

  const [point, technicians, events] = await Promise.all([
    getWaterPoint(ticket.pointId),
    listTechnicians(),
    listTicketActivity(ticket.id),
  ]);

  const activity: ActivityItem[] = events
    .filter((event) => !isTimelineStepTitle(event.title))
    .map((event) => ({
      title: event.title,
      detail: event.detail,
      when: relativeTime(event.occurred_at),
    }));

  return (
    <TicketDetailView
      ticket={ticket}
      point={point}
      technicians={technicians}
      activity={activity}
    />
  );
}

export default function TicketDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <TicketDetail params={params} />
    </Suspense>
  );
}
