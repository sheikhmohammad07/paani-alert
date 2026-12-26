"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { Icon } from "@/components/Icons";
import { Avatar } from "@/components/app/AppPrimitives";
import { roles } from "@/lib/mock-data";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("ayesha@saylani.org");
  const [password, setPassword] = useState("demo1234");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || password.length < 6) {
      setError("Enter an email and a password of at least 6 characters.");
      return;
    }
    setError("");
    router.push("/app");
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
          Sign in to your workspace or jump straight into a role preview below.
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
          <input type="checkbox" defaultChecked className="h-4 w-4 accent-[#0e6b7e]" />
          Keep me signed in on this device
        </label>

        <button
          type="submit"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-coral text-[0.92rem] font-bold text-white transition-colors hover:bg-[#e25438]"
        >
          Sign in <Icon name="arrowRight" size={16} />
        </button>
      </form>

      <div className="my-8 flex items-center gap-3">
        <span className="h-px flex-1 bg-line" />
        <span className="font-mono text-[0.64rem] uppercase tracking-[0.1em] text-muted">
          Or preview a role
        </span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {roles.map((r) => (
          <Link
            key={r.id}
            href={r.home}
            className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-3 py-2.5 transition-colors hover:border-azure hover:bg-ice"
          >
            <Avatar initials={r.initials} tone={r.accent} size="sm" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[0.78rem] font-bold text-ink">{r.label}</span>
              <span className="block truncate font-mono text-[0.6rem] text-muted">{r.user}</span>
            </span>
            <Icon name="arrowUpRight" size={14} className="text-ocean" />
          </Link>
        ))}
      </div>

      <p className="mt-7 text-center text-[0.86rem] text-muted">
        New to Paani Alert?{" "}
        <Link href="/signup" className="font-bold text-ocean hover:text-ink">
          Create an account
        </Link>
      </p>
    </AuthFrame>
  );
}
