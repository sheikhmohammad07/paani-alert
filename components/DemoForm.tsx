"use client";

import { useActionState, useState } from "react";
import { Icon } from "@/components/Icons";
import { requestDemo, type DemoRequestState } from "@/lib/actions/demo";

const interests = [
  "QR + map fault reporting",
  "Repair assignment & tracking",
  "Manager insights",
  "Gemini photo suggestion",
];

const initial: DemoRequestState = { ok: false, error: "" };

export function DemoForm() {
  const [state, formAction, pending] = useActionState(requestDemo, initial);
  const [name, setName] = useState("");
  const [orgType, setOrgType] = useState("Saylani water points");
  const [chosen, setChosen] = useState<string[]>([
    "QR + map fault reporting",
    "Repair assignment & tracking",
  ]);

  const toggle = (item: string) =>
    setChosen((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );

  if (state.ok) {
    const org = state.organisation || orgType;
    return (
      <div className="rounded-[24px] border border-[#c4ebdc] bg-[#f2fbf7] p-8 text-center sm:p-10">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-mint text-white">
          <Icon name="checkCircle" size={28} />
        </span>
        <h3 className="mt-6 font-display text-[1.6rem] font-bold text-ink">
          Thanks, {state.name || "friend"}.
        </h3>
        <p className="mx-auto mt-3 max-w-md text-[0.92rem] leading-[1.75] text-muted">
          Your walkthrough request is saved. The Paani Alert team will follow up about a{" "}
          <strong className="font-bold text-ink">{org}</strong> walkthrough at the email you
          left above.
        </p>
        {chosen.length ? (
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {chosen.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#c4ebdc] bg-white px-3 py-1.5 text-[0.75rem] font-semibold text-[#0f7c5b]"
              >
                ✓ {item}
              </span>
            ))}
          </div>
        ) : null}
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-[0.85rem] font-bold text-ink transition-colors hover:bg-paper"
        >
          Send another request <Icon name="arrowRight" size={15} />
        </button>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="rounded-[24px] border border-line bg-white p-6 shadow-[0_24px_60px_-44px_rgba(4,43,56,0.45)] sm:p-8"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line pb-5">
        <div>
          <p className="font-display text-[1.2rem] font-bold text-ink">Book a walkthrough</p>
          <p className="mt-1 text-[0.82rem] text-muted">
            See the reporting, tracking, and manager views.
          </p>
        </div>
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-mist text-ocean">
          <Icon name="mail" size={19} />
        </span>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="demo-name" className="block text-[0.8rem] font-bold text-ink">
            Your name <span className="text-coral">*</span>
          </label>
          <input
            id="demo-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ayesha Khan"
            className="mt-2 h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-[0.9rem] text-ink outline-none transition-colors placeholder:text-muted/55 focus:border-azure focus:bg-white"
          />
        </div>
        <div>
          <label htmlFor="demo-email" className="block text-[0.8rem] font-bold text-ink">
            Work email <span className="text-coral">*</span>
          </label>
          <input
            id="demo-email"
            name="email"
            type="email"
            required
            placeholder="you@organisation.org"
            className="mt-2 h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-[0.9rem] text-ink outline-none transition-colors placeholder:text-muted/55 focus:border-azure focus:bg-white"
          />
        </div>
        <div>
          <label htmlFor="demo-org" className="block text-[0.8rem] font-bold text-ink">
            Organisation
          </label>
          <select
            id="demo-org"
            name="organisation"
            value={orgType}
            onChange={(e) => setOrgType(e.target.value)}
            className="mt-2 h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-[0.9rem] text-ink outline-none transition-colors focus:border-azure focus:bg-white"
          >
            <option>Saylani water points</option>
            <option>City water services</option>
            <option>Another water network</option>
          </select>
        </div>
        <div>
          <label htmlFor="demo-points" className="block text-[0.8rem] font-bold text-ink">
            Approx. water points
          </label>
          <select
            id="demo-points"
            name="points"
            className="mt-2 h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-[0.9rem] text-ink outline-none transition-colors focus:border-azure focus:bg-white"
          >
            <option>1 – 50</option>
            <option>51 – 200</option>
            <option>201 – 1,000</option>
            <option>1,000+</option>
          </select>
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="text-[0.8rem] font-bold text-ink">
          What would you like to see?
        </legend>
        {chosen.map((item) => (
          <input key={item} type="hidden" name="interests" value={item} />
        ))}
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {interests.map((item) => {
            const checked = chosen.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggle(item)}
                aria-pressed={checked}
                className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left text-[0.83rem] font-semibold transition-colors ${
                  checked
                    ? "border-azure bg-ice text-ink"
                    : "border-line bg-paper text-muted hover:bg-white"
                }`}
              >
                <span
                  className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border ${
                    checked ? "border-azure bg-azure text-white" : "border-line bg-white"
                  }`}
                >
                  {checked ? <Icon name="check" size={12} strokeWidth={2.6} /> : null}
                </span>
                {item}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6">
        <label htmlFor="demo-notes" className="block text-[0.8rem] font-bold text-ink">
          Anything else? <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea
          id="demo-notes"
          name="notes"
          rows={3}
          placeholder="Tell us about your water points, zones, or reporting challenges..."
          className="mt-2 w-full rounded-xl border border-line bg-paper px-3.5 py-3 text-[0.9rem] text-ink outline-none transition-colors placeholder:text-muted/55 focus:border-azure focus:bg-white"
        />
      </div>

      <div className="mt-7 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 font-mono text-[0.66rem] text-muted">
          <Icon name="shield" size={14} className="text-mint" />
          Stored in Neon Postgres · used only to arrange the walkthrough
        </p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-coral px-6 text-[0.9rem] font-bold text-white transition-colors hover:bg-[#e25438] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Sending…" : "Request the walkthrough"}{" "}
          <Icon name="send" size={16} />
        </button>
      </div>
      {!state.ok && state.error ? (
        <p className="mt-4 rounded-xl border border-[#f9d4ca] bg-[#fff0ec] px-4 py-3 text-[0.8rem] font-semibold text-[#c8472e]">
          {state.error}
        </p>
      ) : null}
    </form>
  );
}
