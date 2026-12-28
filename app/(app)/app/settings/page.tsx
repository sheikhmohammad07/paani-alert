import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ScreenSkeleton } from "@/components/app/Loading";
import { SettingsView, type SettingsProfile } from "@/components/app/SettingsView";
import { getOrganisationName } from "@/lib/db/queries";
import { getSessionProfile } from "@/lib/db/session";
import type { RoleId } from "@/lib/mock-data";

async function SettingsLoader() {
  const session = await getSessionProfile();
  if (!session) redirect("/login");

  const profile = session.profile;
  const organisation = await getOrganisationName(profile?.organisationId ?? null);
  const preferences =
    profile?.preferences && typeof profile.preferences === "object" ? profile.preferences : {};

  const props: SettingsProfile = {
    name: profile?.name || session.user.name || session.user.email,
    email: session.user.email,
    role: (profile?.role ?? "reporter") as RoleId,
    zone: profile?.zone ?? null,
    phone: profile?.phone ?? null,
    organisation,
    preferences,
  };

  return <SettingsView profile={props} />;
}

export default function AccountSettingsPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <SettingsLoader />
    </Suspense>
  );
}
