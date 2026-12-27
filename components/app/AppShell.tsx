"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Icon, type IconName } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { Avatar } from "@/components/app/AppPrimitives";
import { SignOutButton } from "@/components/app/SignOutButton";
import { getRole, roles, type RoleId } from "@/lib/mock-data";

type NavItem = { label: string; href: string; icon: IconName };

export function roleFromPath(pathname: string): RoleId {
  if (pathname.startsWith("/app/super-admin")) return "super-admin";
  if (pathname.startsWith("/app/manager")) return "manager";
  if (pathname.startsWith("/app/coordinator")) return "coordinator";
  if (pathname.startsWith("/app/technician")) return "technician";
  return "reporter";
}

const commonNav: NavItem[] = [
  { label: "Water points", href: "/app/water-points", icon: "mapPin" },
  { label: "Notifications", href: "/app/notifications", icon: "bell" },
  { label: "Settings", href: "/app/settings", icon: "shield" },
];

const navByRole: Record<RoleId, NavItem[]> = {
  "super-admin": [
    { label: "Platform overview", href: "/app/super-admin", icon: "grid" },
    { label: "Organisations", href: "/app/super-admin/organisations", icon: "building" },
    { label: "User directory", href: "/app/super-admin/users", icon: "users" },
    { label: "Platform settings", href: "/app/super-admin/settings", icon: "shield" },
    ...commonNav,
  ],
  manager: [
    { label: "Manager insights", href: "/app/manager", icon: "chart" },
    { label: "All tickets", href: "/app/tickets", icon: "clipboard" },
    ...commonNav,
  ],
  coordinator: [
    { label: "Triage queue", href: "/app/coordinator", icon: "clipboard" },
    { label: "All tickets", href: "/app/tickets", icon: "layers" },
    ...commonNav,
  ],
  technician: [
    { label: "My jobs", href: "/app/technician", icon: "wrench" },
    { label: "Active job", href: "/app/technician/active", icon: "route" },
    ...commonNav,
  ],
  reporter: [
    { label: "Report a fault", href: "/app/report", icon: "camera" },
    { label: "Track a report", href: "/app/track", icon: "search" },
    ...commonNav,
  ],
};

const roleHomeNav: NavItem = { label: "Role workspace", href: "/app", icon: "grid" };

export function AppShell({
  children,
  badge = null,
}: {
  children: React.ReactNode;
  /** Unread-notification dot, streamed in as a server component. */
  badge?: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const roleId = roleFromPath(pathname);
  const role = getRole(roleId);
  const nav = navByRole[roleId];

  const sidebar = (
    <div className="flex h-full flex-col bg-deep text-white">
      <div className="flex h-[72px] items-center justify-between border-b border-white/10 px-5">
        <Logo light href="/" />
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="grid h-8 w-8 place-items-center rounded-lg text-white/70 lg:hidden"
          aria-label="Close navigation"
        >
          <Icon name="close" size={18} />
        </button>
      </div>

      <div className="px-4 pt-5">
        <p className="px-2 font-mono text-[0.62rem] uppercase tracking-[0.13em] text-white/40">
          Role workspace
        </p>
        <div className="mt-2 flex items-center gap-2.5 rounded-xl border border-white/12 bg-white/6 px-3 py-2.5">
          <Avatar initials={role.initials} tone="bg-sky/20 text-sky" size="sm" />
          <div className="min-w-0">
            <p className="truncate text-[0.8rem] font-bold">{role.label}</p>
            <p className="truncate font-mono text-[0.6rem] text-white/45">{role.user}</p>
          </div>
        </div>
      </div>

      <nav className="mt-6 flex-1 space-y-1 overflow-y-auto px-3 pb-6" aria-label="App navigation">
        <NavLink item={roleHomeNav} active={pathname === "/app"} />
        <p className="px-3 pb-2 pt-5 font-mono text-[0.62rem] uppercase tracking-[0.13em] text-white/35">
          {role.short} menu
        </p>
        {nav.map((item) => (
          <NavLink key={item.href} item={item} active={pathname === item.href} />
        ))}
      </nav>

      <div className="border-t border-white/10 p-4">
        <Link
          href="/"
          className="flex items-center justify-between rounded-xl px-3 py-2.5 text-[0.8rem] font-semibold text-white/60 transition-colors hover:bg-white/8 hover:text-white"
        >
          Back to website
          <Icon name="arrowUpRight" size={15} />
        </Link>
        <div className="mt-1">
          <SignOutButton />
        </div>
        <p className="mt-2 px-3 font-mono text-[0.6rem] text-white/30">
          Neon Auth · Neon Postgres
        </p>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-paper">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[258px] shrink-0 lg:block">{sidebar}</aside>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Dim navigation"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-deep/60"
          />
          <aside className="relative z-10 h-full w-[275px] max-w-[85vw]">{sidebar}</aside>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between gap-3 border-b border-line bg-paper/95 px-4 backdrop-blur-md sm:px-7">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-white text-ink lg:hidden"
              aria-label="Open navigation"
            >
              <Icon name="menu" size={18} />
            </button>
            <div className="hidden min-w-0 items-center gap-2 font-mono text-[0.72rem] text-muted md:flex">
              <span>Paani Alert</span>
              <span className="text-line">/</span>
              <span className="truncate font-semibold text-ink">{role.label}</span>
            </div>
            <span className="rounded-full border border-ocean/15 bg-mist px-2.5 py-1 font-mono text-[0.62rem] font-bold uppercase tracking-[0.08em] text-ocean md:hidden">
              {role.short}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-2 rounded-xl border border-line bg-white px-3 py-2 text-muted xl:flex">
              <Icon name="search" size={15} />
              <input
                type="search"
                placeholder="Search tickets, points, people"
                aria-label="Search (UI preview)"
                className="w-52 bg-transparent text-[0.8rem] text-ink outline-none placeholder:text-muted/60"
              />
              <span className="rounded border border-line px-1 font-mono text-[0.6rem]">âŒ˜K</span>
            </div>

            {/* Role switcher */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setSwitcherOpen((v) => !v)}
                aria-expanded={switcherOpen}
                className="flex h-9 items-center gap-2 rounded-xl border border-line bg-white px-3 text-[0.78rem] font-bold text-ink transition-colors hover:bg-mist"
              >
                <span className="hidden sm:inline">Switch role</span>
                <Icon name="chevronDown" size={14} className="text-ocean" />
              </button>
              {switcherOpen ? (
                <>
                  <button
                    type="button"
                    aria-label="Close role switcher"
                    onClick={() => setSwitcherOpen(false)}
                    className="fixed inset-0 z-40 cursor-default"
                  />
                  <div className="absolute right-0 z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-[0_22px_60px_-24px_rgba(4,43,56,0.4)]">
                    <p className="px-3 py-2 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-muted">
                      Preview as another role
                    </p>
                    {roles.map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => {
                          setSwitcherOpen(false);
                          router.push(r.home);
                        }}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                          r.id === roleId ? "bg-mist" : "hover:bg-paper"
                        }`}
                      >
                        <Avatar initials={r.initials} tone={r.accent} size="sm" />
                        <span className="min-w-0 flex-1">
                          <span className="block text-[0.82rem] font-bold text-ink">{r.label}</span>
                          <span className="block truncate text-[0.7rem] text-muted">{r.user}</span>
                        </span>
                        {r.id === roleId ? <Icon name="check" size={15} className="text-ocean" /> : null}
                      </button>
                    ))}
                  </div>
                </>
              ) : null}
            </div>

            <Link
              href="/app/notifications"
              className="relative grid h-9 w-9 place-items-center rounded-xl border border-line bg-white text-ink transition-colors hover:bg-mist"
              aria-label="Notifications"
            >
              <Icon name="bell" size={17} />
              {badge}
            </Link>

            <Link href="/app/settings" className="flex items-center gap-2.5" aria-label="Account settings">
              <Avatar initials={role.initials} tone={role.accent} size="sm" />
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-7 sm:px-7 sm:py-9">
          {children}
          <p className="mt-10 border-t border-line pt-5 font-mono text-[0.64rem] uppercase tracking-[0.08em] text-muted/60">
            Paani Alert · Live records from Neon Postgres
          </p>
        </main>
      </div>
    </div>
  );
}

function NavLink({ item, active }: { item: NavItem; active: boolean }) {
  return (
    <Link
      href={item.href}
      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.84rem] font-semibold transition-colors ${
        active ? "bg-white/14 text-white" : "text-white/60 hover:bg-white/7 hover:text-white"
      }`}
    >
      <Icon name={item.icon} size={17} className={active ? "text-sky" : "text-white/50"} />
      <span className="flex-1">{item.label}</span>
      {active ? <span className="h-1.5 w-1.5 rounded-full bg-sky" /> : null}
    </Link>
  );
}

