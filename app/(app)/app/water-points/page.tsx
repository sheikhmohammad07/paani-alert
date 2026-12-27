import { Suspense } from "react";
import { ScreenSkeleton } from "@/components/app/Loading";
import { WaterPointsView } from "@/components/app/WaterPointsView";
import { listWaterPoints } from "@/lib/db/queries";

export default function WaterPointsPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <WaterPointsLoader />
    </Suspense>
  );
}

async function WaterPointsLoader() {
  const waterPoints = await listWaterPoints();
  return <WaterPointsView waterPoints={waterPoints} />;
}
