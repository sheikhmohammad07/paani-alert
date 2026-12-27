"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icons";
import { authClient } from "@/lib/auth/client";

export function SignOutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  const signOut = async () => {
    setPending(true);
    try {
      await authClient.signOut();
    } finally {
      setPending(false);
      router.push("/login");
      router.refresh();
    }
  };

  return (
    <button
      type="button"
      onClick={signOut}
      disabled={pending}
      className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-[0.8rem] font-semibold text-white/60 transition-colors hover:bg-white/8 hover:text-white disabled:opacity-60"
    >
      {pending ? "Signing out…" : "Sign out"}
      <Icon name="arrowUpRight" size={15} />
    </button>
  );
}
