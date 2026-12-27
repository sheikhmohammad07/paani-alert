"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { Icon, type IconName } from "@/components/Icons";
import { authClient } from "@/lib/auth/client";
import { syncProfile } from "@/lib/actions/profile";
import { roles, type RoleId } from "@/lib/mock-data";

const roleChoices: { id: RoleId; icon: IconName; blurb: string }[] = [
  { id: "super-admin", icon: "shield", blurb: "Manage organisations, users, and platform settings" },
  { id: "manager", icon: "chart", blurb: "Monitor faults, repair times, and zone performance" },
  { id: "coordinator", icon: "clipboard", blurb: "Triage reports and assign field technicians" },
  { id: "technician", icon: "wrench", blurb: "Work assigned repair jobs and verify fixes" },
  { id: "reporter", icon: "camera", blurb: "Report faults by QR or map and follow progress" },
];

export default function SignupPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<RoleId>("coordinator");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("Saylani Water Points");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || password.length < 8) {
      setError("Please complete your name, email, and a password of at least 8 characters.");
      return;
    }
    setError("");
    setPending(true);
    const { error } = await authClient.signUp.email({
      email: email.trim(),
      password,
      name: name.trim(),
    });
    if (error) {
      setPending(false);
      setError(error.message ?? "Could not create the account. Try a different email.");
      return;
    }
    // Persist the chosen role, organisation, and name onto the workspace
    // profile so dashboards immediately reflect the right persona.
    try {
      await syncProfile({ role: selected, organisationName: org, name: name.trim() });
    } catch {
      // Profile sync is best-effort — the account is already created and the
      // profile falls back to the reporter role on first sign-in.
    }
    router.push(roles.find((r) => r.id === selected)?.home ?? "/app");
    router.refresh();
  };

  return (
    <AuthFrame sideEyebrow="Join the network" sideTitle="A clearer path" sideAccent="from fault to fix.">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-ocean/15 bg-mist px-3 py-1 font-mono text-[0.64rem] uppercase tracking-[0.1em] text-ocean">
          Create account
        </span>
        <h1 className="mt-5 font-display text-[2.1rem] font-bold leading-[1.1] text-ink">
          Set up your Paani Alert role
        </h1>
        <p className="mt-2.5 text-[0.9rem] leading-[1.7] text-muted">
          Choose how you work with water points. Your account is created securely with your
          organisation&apos;s workspace.
        </p>
      </div>

      <form onSubmit={submit} className="mt-7 space-y-5">
        <div>
          <p className="text-[0.8rem] font-bold text-ink">I am joining as</p>
          <div className="mt-2.5 space-y-2">
            {roleChoices.map((choice) => {
              const active = selected === choice.id;
              return (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => setSelected(choice.id)}
                  aria-pressed={active}
                  className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors ${
                    active ? "border-azure bg-ice" : "border-line bg-white hover:bg-paper"
                  }`}
                >
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${
                      active ? "bg-azure text-white" : "bg-mist text-ocean"
                    }`}
                  >
                    <Icon name={choice.icon} size={17} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.84rem] font-bold text-ink">
                      {roles.find((r) => r.id === choice.id)?.label}
                    </span>
                    <span className="block text-[0.74rem] text-muted">{choice.blurb}</span>
                  </span>
                  <span
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${
                      active ? "border-azure bg-azure text-white" : "border-line bg-white"
                    }`}
                  >
                    {active ? <Icon name="check" size={12} strokeWidth={2.8} /> : null}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="signup-name" className="block text-[0.8rem] font-bold text-ink">
              Full name
            </label>
            <input
              id="signup-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="mt-2 h-11 w-full rounded-xl border border-line bg-white px-3.5 text-[0.9rem] outline-none focus:border-azure"
            />
          </div>
          <div>
            <label htmlFor="signup-org" className="block text-[0.8rem] font-bold text-ink">
              Organisation
            </label>
            <select
              id="signup-org"
              value={org}
              onChange={(e) => setOrg(e.target.value)}
              className="mt-2 h-11 w-full rounded-xl border border-line bg-white px-3.5 text-[0.9rem] text-ink outline-none focus:border-azure"
            >
              <option>Saylani Water Points</option>
              <option>Karachi City Water</option>
              <option>Hyderabad Water Services</option>
              <option>Another water network</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="signup-email" className="block text-[0.8rem] font-bold text-ink">
            Work email
          </label>
          <input
            id="signup-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@organisation.org"
            className="mt-2 h-11 w-full rounded-xl border border-line bg-white px-3.5 text-[0.9rem] outline-none focus:border-azure"
          />
        </div>

        <div>
          <label htmlFor="signup-password" className="block text-[0.8rem] font-bold text-ink">
            Password
          </label>
          <input
            id="signup-password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 8 characters"
            className="mt-2 h-11 w-full rounded-xl border border-line bg-white px-3.5 text-[0.9rem] outline-none focus:border-azure"
          />
        </div>

        {error ? (
          <p className="rounded-xl border border-[#f9d4ca] bg-[#fff0ec] px-3.5 py-2.5 text-[0.8rem] font-semibold text-[#c8472e]">
            {error}
          </p>
        ) : null}

        <label className="flex items-start gap-2.5 text-[0.8rem] leading-[1.5] text-muted">
          <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-[#0e6b7e]" />
          I agree to use Paani Alert only for legitimate water point reporting and repair
          coordination for my organisation.
        </label>

        <button
          type="submit"
          disabled={pending}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-coral text-[0.92rem] font-bold text-white transition-colors hover:bg-[#e25438] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Creating account…" : (
            <>
              Continue to {selected === "reporter" ? "report a fault" : "workspace"}{" "}
              <Icon name="arrowRight" size={16} />
            </>
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-[0.86rem] text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-ocean hover:text-ink">
          Sign in
        </Link>
      </p>
    </AuthFrame>
  );
}
