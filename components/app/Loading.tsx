/** Shared fallback UI while a server component reads from Neon Postgres. */

export function ScreenSkeleton() {
  return (
    <div className="space-y-7" aria-busy="true" aria-live="polite">
      <div className="border-b border-line pb-6">
        <div className="h-3 w-40 animate-pulse rounded bg-line" />
        <div className="mt-4 h-8 w-72 max-w-full animate-pulse rounded bg-line" />
        <div className="mt-3 h-3.5 w-[min(34rem,80%)] animate-pulse rounded bg-line" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-28 animate-pulse rounded-[20px] border border-line bg-white" />
        ))}
      </div>
      <div className="h-72 animate-pulse rounded-[20px] border border-line bg-white" />
      <p className="font-mono text-[0.66rem] uppercase tracking-[0.12em] text-muted/70">
        Loading from Neon Postgres…
      </p>
    </div>
  );
}

export function PanelSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="space-y-3" aria-busy="true">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-14 animate-pulse rounded-xl bg-paper" />
      ))}
    </div>
  );
}

/**
 * Shell-shaped fallback. Needed because AppShell reads `usePathname()`, which
 * cannot resolve while prerendering routes with request-time params.
 */
export function AppShellSkeleton() {
  return (
    <div className="flex min-h-screen bg-paper" aria-busy="true">
      <aside className="sticky top-0 hidden h-screen w-[258px] shrink-0 bg-deep lg:block">
        <div className="h-[72px] border-b border-white/10" />
        <div className="space-y-3 p-4">
          <div className="h-9 animate-pulse rounded-xl bg-white/10" />
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-9 animate-pulse rounded-xl bg-white/6" />
          ))}
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 h-[72px] border-b border-line bg-paper/95" />
        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-7 sm:px-7 sm:py-9">
          <ScreenSkeleton />
        </main>
      </div>
    </div>
  );
}
