"use client";

import { useState } from "react";
import Link from "next/link";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { Icon } from "@/components/Icons";
import { authClient } from "@/lib/auth/client";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setPending(true);
    const { error } = await authClient.requestPasswordReset({ email: email.trim() });
    setPending(false);
    if (error) {
      setError(error.message ?? "Could not start the reset. Try again in a moment.");
      return;
    }
    setSent(true);
  };

  return (
    <AuthFrame sideEyebrow="Account recovery" sideTitle="Back to your" sideAccent="workspace.">
      {sent ? (
        <div className="rounded-[22px] border border-[#c4ebdc] bg-[#f2fbf7] p-7 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-mint text-white">
            <Icon name="checkCircle" size={28} />
          </span>
          <h1 className="mt-6 font-display text-[1.7rem] font-bold text-ink">
            Check your inbox
          </h1>
          <p className="mt-3 text-[0.9rem] leading-[1.7] text-muted">
            If an account exists for <strong className="font-bold text-ink">{email}</strong>,
            a password reset link is on its way.
          </p>
          <Link
            href="/login"
            className="mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink px-6 text-[0.88rem] font-bold text-white"
          >
            Back to sign in <Icon name="arrowRight" size={15} />
          </Link>
        </div>
      ) : (
        <>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-ocean/15 bg-mist px-3 py-1 font-mono text-[0.64rem] uppercase tracking-[0.1em] text-ocean">
              Reset password
            </span>
            <h1 className="mt-5 font-display text-[2.1rem] font-bold leading-[1.1] text-ink">
              Forgot your password?
            </h1>
            <p className="mt-2.5 text-[0.9rem] leading-[1.7] text-muted">
              Enter your email and we&apos;ll send you a secure link to set a new password.
            </p>
          </div>

          <form onSubmit={submit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="reset-email" className="block text-[0.8rem] font-bold text-ink">
                Email address
              </label>
              <input
                id="reset-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@organisation.org"
                className="mt-2 h-11 w-full rounded-xl border border-line bg-white px-3.5 text-[0.9rem] outline-none focus:border-azure"
              />
            </div>

            {error ? (
              <p className="rounded-xl border border-[#f9d4ca] bg-[#fff0ec] px-3.5 py-2.5 text-[0.8rem] font-semibold text-[#c8472e]">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={pending}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-coral text-[0.92rem] font-bold text-white transition-colors hover:bg-[#e25438] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {pending ? "Sending…" : "Send reset link"} <Icon name="send" size={16} />
            </button>
          </form>

          <p className="mt-7 text-center text-[0.86rem] text-muted">
            Remembered it?{" "}
            <Link href="/login" className="font-bold text-ocean hover:text-ink">
              Back to sign in
            </Link>
          </p>
        </>
      )}
    </AuthFrame>
  );
}
