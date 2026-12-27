"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { Icon } from "@/components/Icons";
import { authClient } from "@/lib/auth/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || password.length < 8) {
      setError("Enter an email and a password of at least 8 characters.");
      return;
    }
    setError("");
    setPending(true);
    const { error } = await authClient.signIn.email({
      email: email.trim(),
      password,
      rememberMe: remember,
    });
    setPending(false);
    if (error) {
      setError(error.message ?? "Could not sign in. Check your email and password.");
      return;
    }
    router.push("/app");
    router.refresh();
  };

  return (
    <AuthFrame sideEyebrow="Welcome back" sideTitle="Water keeps flowing," sideAccent="when everyone knows.">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-ocean/15 bg-mist px-3 py-1 font-mono text-[0.64rem] uppercase tracking-[0.1em] text-ocean">
          Sign in
        </span>
        <h1 className="mt-5 font-display text-[2.1rem] font-bold leading-[1.1] text-ink">
          Welcome back to Paani Alert
        </h1>
        <p className="mt-2.5 text-[0.9rem] leading-[1.7] text-muted">
          Sign in to your workspace to review reports, assignments, and repairs.
        </p>
      </div>

      <form onSubmit={submit} className="mt-8 space-y-4">
        <div>
          <label htmlFor="login-email" className="block text-[0.8rem] font-bold text-ink">
            Email address
          </label>
          <input
            id="login-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@organisation.org"
            className="mt-2 h-11 w-full rounded-xl border border-line bg-white px-3.5 text-[0.9rem] text-ink outline-none transition-colors focus:border-azure"
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="login-password" className="block text-[0.8rem] font-bold text-ink">
              Password
            </label>
            <Link href="/forgot-password" className="text-[0.78rem] font-semibold text-ocean hover:text-ink">
              Forgot password?
            </Link>
          </div>
          <div className="relative mt-2">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="h-11 w-full rounded-xl border border-line bg-white pl-3.5 pr-11 text-[0.9rem] text-ink outline-none transition-colors focus:border-azure"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[0.65rem] font-bold uppercase text-muted hover:text-ink"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        {error ? (
          <p className="rounded-xl border border-[#f9d4ca] bg-[#fff0ec] px-3.5 py-2.5 text-[0.8rem] font-semibold text-[#c8472e]">
            {error}
          </p>
        ) : null}

        <label className="flex items-center gap-2.5 text-[0.82rem] text-muted">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="h-4 w-4 accent-[#0e6b7e]"
          />
          Keep me signed in on this device
        </label>

        <button
          type="submit"
          disabled={pending}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-coral text-[0.92rem] font-bold text-white transition-colors hover:bg-[#e25438] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Signing in…" : "Sign in"} <Icon name="arrowRight" size={16} />
        </button>
      </form>

      <p className="mt-7 text-center text-[0.86rem] text-muted">
        New to Paani Alert?{" "}
        <Link href="/signup" className="font-bold text-ocean hover:text-ink">
          Create an account
        </Link>
      </p>
    </AuthFrame>
  );
}
