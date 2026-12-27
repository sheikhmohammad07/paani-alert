import { Suspense } from "react";
import { ScreenSkeleton } from "@/components/app/Loading";
import { ReportFormView } from "@/components/app/ReportFormView";
import { listWaterPoints } from "@/lib/db/queries";
import { geminiConfigured } from "@/lib/gemini";

export default function ReportFaultPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <ReportLoader />
    </Suspense>
  );
}

async function ReportLoader() {
  const waterPoints = await listWaterPoints();
  return <ReportFormView waterPoints={waterPoints} geminiEnabled={geminiConfigured()} />;
}
