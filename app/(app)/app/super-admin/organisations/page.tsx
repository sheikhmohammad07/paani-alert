import { Suspense } from "react";
import { ScreenSkeleton } from "@/components/app/Loading";
import { OrganisationsView } from "@/components/app/OrganisationsView";
import { listOrganisations } from "@/lib/db/queries";

export default function OrganisationsPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <OrganisationsLoader />
    </Suspense>
  );
}

async function OrganisationsLoader() {
  const organisations = await listOrganisations();
  return <OrganisationsView organisations={organisations} />;
}
