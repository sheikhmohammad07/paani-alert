import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Icon } from "@/components/Icons";

const columns = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "/how-it-works" },
      { label: "Features", href: "/features" },
      { label: "Report flow preview", href: "/#preview" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Who it's for",
    links: [
      { label: "Saylani water points", href: "/for-saylani" },
      { label: "City water services", href: "/for-cities" },
      { label: "Request a demo", href: "/request-demo" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", href: "/login" },
      { label: "Sign up", href: "/signup" },
      { label: "Role workspace", href: "/app" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-deep text-white">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8">
        <div className="grid gap-12 border-b border-white/12 pb-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-sm text-[0.95rem] leading-[1.75] text-white/65">
              Track every water point, from fault to repair. Built first for Saylani
              water points, ready for city water services.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/6 px-3.5 py-1.5 text-[0.75rem] font-semibold text-sky">
              <Icon name="droplet" size={14} />
              Water stays flowing. Everyone knows who is on it.
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-sans text-[0.72rem] font-bold uppercase tracking-[0.16em] text-white/45">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-[0.9rem] text-white/80 transition-colors hover:text-sky"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 pt-7 text-[0.8rem] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Paani Alert. A concept for reliable water service.</p>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.08em]">
            Saylani first · City ready
          </p>
        </div>
      </div>
    </footer>
  );
}
