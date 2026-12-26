import { Suspense } from "react";
import { TrackReportView } from "@/components/app/TrackReportView";

async function TrackLookup({
  searchParams,
}: {
  searchParams: PageProps<"/app/track">["searchParams"];
}) {
  const { ticket } = await searchParams;
  const initialTicket = typeof ticket === "string" ? ticket : undefined;
  return <TrackReportView initialTicket={initialTicket} />;
}

export default function TrackReportPage(props: PageProps<"/app/track">) {
  return (
    <Suspense fallback={<div className="h-64 animate-pulse rounded-[22px] border border-line bg-white" />}>
      <TrackLookup searchParams={props.searchParams} />
    </Suspense>
  );
}
