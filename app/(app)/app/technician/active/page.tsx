import Link from "next/link";
import { Suspense } from "react";
import { Icon } from "@/components/Icons";
import { PageHeader } from "@/components/app/AppPrimitives";
import { ScreenSkeleton } from "@/components/app/Loading";
import { ActiveJobView } from "@/components/app/ActiveJobView";
import { getActiveTechnicianJob, getWaterPoint } from "@/lib/db/queries";
import { requireRole, ROUTE_ROLES } from "@/lib/db/guards";
import { getSessionProfile } from "@/lib/db/session";

export default function ActiveJobPage() {
  return (
    <Suspense fallback={<ScreenSkeleton />}>
      <ActiveJob />
    </Suspense>
  );
}

async function ActiveJob() {
  await requireRole(...ROUTE_ROLES.technician);
  const session = await getSessionProfile();
  const ticket = session ? await getActiveTechnicianJob(session.user.id) : null;

  if (!ticket) {
    return (
      <div className="space-y-7">
        <Link
          href="/app/technician"
          className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-ocean hover:text-ink"
        >
          <Icon name="arrowRight" size={13} className="rotate-180" /> My jobs
        </Link>
        <PageHeader
          eyebrow="Active job"
          title="No active job right now"
          description="When a coordinator assigns you a repair, the active job workspace will appear here."
          actions={
            <Link
              href="/app/technician"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-[0.85rem] font-bold text-white hover:bg-ocean"
            >
              View my jobs <Icon name="arrowRight" size={15} />
            </Link>
          }
        />
        <div className="rounded-[22px] border border-dashed border-line bg-white px-6 py-14 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-mist text-ocean">
            <Icon name="wrench" size={22} />
          </span>
          <p className="mt-4 font-display text-[1.1rem] font-bold text-ink">You&apos;re all caught up</p>
          <p className="mt-2 text-[0.86rem] text-muted">
            New assignments will show your route, checklist, and photo capture here.
          </p>
        </div>
      </div>
    );
  }

  const point = await getWaterPoint(ticket.pointId);
  return <ActiveJobView ticket={ticket} point={point} />;
}
