import { Suspense } from "react";
import { ScreenSkeleton } from "@/components/app/Loading";
import { TrackReportView } from "@/components/app/TrackReportView";
import { getTicket, listRecentTickets } from "@/lib/db/queries";

async function TrackLookup({
  searchParams,
}: {
  searchParams: PageProps<"/app/track">["searchParams"];
}) {
  const { ticket } = await searchParams;
  const requested = typeof ticket === "string" ? ticket : "";

  const [initialData, recent] = await Promise.all([
    requested ? getTicket(requested) : null,
    listRecentTickets(6),
  ]);

  return <TrackReportView initialTicket={requested} initialData={initialData} recent={recent} />;
}

export default function TrackReportPage(props: PageProps<"/app/track">) {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <TrackLookup searchParams={props.searchParams} />
    </Suspense>
  );
}
