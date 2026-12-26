"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";
import { Icon } from "@/components/Icons";
import { ButtonLink } from "@/components/ui";

const nav = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Features", href: "/features" },
  { label: "For Saylani", href: "/for-saylani" },
  { label: "For cities", href: "/for-cities" },
  { label: "FAQ", href: "/#faq" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-[0.875rem] font-semibold transition-colors ${
                  active
                    ? "bg-mist text-ocean"
                    : "text-ink/75 hover:bg-cream/70 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href="/login"
            className="rounded-full px-3 py-2 text-[0.875rem] font-semibold text-ink/80 transition-colors hover:bg-cream/70 hover:text-ocean"
          >
            Sign in
          </Link>
          <ButtonLink href="/signup" variant="coral" className="px-4">
            Sign up
          </ButtonLink>
          <ButtonLink
            href="/request-demo"
            variant="outline"
            icon="arrowUpRight"
            className="hidden px-4 xl:inline-flex"
          >
            Request a demo
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-white text-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <Icon name={open ? "close" : "menu"} size={20} />
        </button>
      </div>

      {open ? (
        <div className="border-t border-line bg-paper px-5 pb-6 pt-3 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-[0.95rem] font-semibold text-ink hover:bg-mist"
              >
                {item.label}
                <Icon name="arrowRight" size={16} className="text-ocean" />
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <ButtonLink href="/login" variant="outline" className="w-full">
                Sign in
              </ButtonLink>
              <ButtonLink href="/signup" variant="coral" className="w-full">
                Sign up
              </ButtonLink>
            </div>
            <div className="mt-2.5">
              <ButtonLink
                href="/request-demo"
                variant="primary"
                icon="arrowUpRight"
                className="w-full"
              >
                Request a demo
              </ButtonLink>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
