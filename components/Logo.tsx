import Link from "next/link";
import { Icon } from "@/components/Icons";

export function Logo({
  light = false,
  href = "/",
}: {
  light?: boolean;
  href?: string;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azure rounded-md"
      aria-label="Paani Alert home"
    >
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-azure text-white shadow-[0_4px_14px_rgba(11,159,224,0.28)] transition-transform group-hover:-rotate-6">
        <Icon name="droplet" size={20} strokeWidth={2.1} />
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-paper bg-coral" />
      </span>
      <span
        className={`font-display text-[1.2rem] font-bold tracking-[-0.04em] ${
          light ? "text-white" : "text-ink"
        }`}
      >
        Paani<span className={light ? "text-sky" : "text-azure"}>Alert</span>
      </span>
    </Link>
  );
}
