import { Suspense } from "react";
import { notFound } from "next/navigation";
import { TicketDetailView } from "@/components/app/TicketDetailView";
import { tickets } from "@/lib/mock-data";

export function generateStaticParams() {
  if (tickets.length === 0) return [{ id: "__placeholder__" }];
  return tickets.map((t) => ({ id: t.id }));
}

async function TicketDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ticket = tickets.find((t) => t.id === id);
  if (!ticket) notFound();
  return <TicketDetailView ticket={ticket} />;
}

export default function TicketDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="h-64 animate-pulse rounded-[22px] border border-line bg-white" />}>
      <TicketDetail params={params} />
    </Suspense>
  );
}
