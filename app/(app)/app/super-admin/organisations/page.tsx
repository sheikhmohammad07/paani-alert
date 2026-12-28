import { Suspense } from "react";
import { ScreenSkeleton } from "@/components/app/Loading";
import { OrganisationsView } from "@/components/app/OrganisationsView";
import { listOrganisations } from "@/lib/db/queries";
import { requireRole, ROUTE_ROLES } from "@/lib/db/guards";

export default function OrganisationsPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <OrganisationsLoader />
    </Suspense>
  );
}

async function OrganisationsLoader() {
  await requireRole(...ROUTE_ROLES.superAdmin);
  const organisations = await listOrganisations();
  return <OrganisationsView organisations={organisations} />;
}
