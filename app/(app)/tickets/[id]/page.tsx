import { notFound } from "next/navigation";
import { TicketDetailView } from "@/components/app/TicketDetailView";
import { tickets } from "@/lib/mock-data";

export function generateStaticParams() {
  return tickets.map((t) => ({ id: t.id }));
}

export default async function TicketDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ticket = tickets.find((t) => t.id === id);
  if (!ticket) notFound();
  return <TicketDetailView ticket={ticket} />;
}
