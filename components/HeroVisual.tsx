import { Icon } from "@/components/Icons";
import { DemoNote, StatusPill } from "@/components/ui";

function FieldMap() {
  return (
    <div className="relative overflow-hidden rounded-[26px] border border-white/15 bg-paper shadow-[0_30px_80px_-25px_rgba(0,0,0,0.55)]">
      <div className="flex items-center justify-between border-b border-line bg-white px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-mist text-ocean">
            <Icon name="mapPin" size={16} strokeWidth={2.2} />
          </span>
          <div>
            <p className="font-display text-[0.85rem] font-bold text-ink">Gulshan zone map</p>
            <p className="font-mono text-[0.65rem] text-muted">14 water points · 1 open fault</p>
          </div>
        </div>
        <StatusPill tone="alert">1 needs attention</StatusPill>
      </div>

      <div className="relative h-[290px] w-full bg-[#eef4f0] sm:h-[320px]">
        <svg
          viewBox="0 0 480 320"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Land blocks */}
          <rect width="480" height="320" fill="#eef5f1" />
          <path d="M0 0h190v118H0z" fill="#e5efe8" />
          <path d="M220 0h260v96H220z" fill="#e7f0ea" />
          <path d="M0 212h160v108H0z" fill="#e4eee7" />
          <path d="M290 186h190v134H290z" fill="#e5efe8" />

          {/* Water channel */}
          <path
            d="M-10 246 C 90 230, 140 268, 230 246 S 380 210, 490 232"
            fill="none"
            stroke="#bde6f7"
            strokeWidth="26"
            strokeLinecap="round"
          />
          <path
            d="M-10 246 C 90 230, 140 268, 230 246 S 380 210, 490 232"
            fill="none"
            stroke="#9bd8f3"
            strokeWidth="3"
            strokeDasharray="9 12"
          />

          {/* Roads */}
          <g stroke="#ffffff" strokeLinecap="round">
            <path d="M198 -10 L198 330" strokeWidth="18" />
            <path d="M-10 132 L490 132" strokeWidth="16" />
            <path d="M-10 206 L490 206" strokeWidth="10" />
            <path d="M322 -10 L322 330" strokeWidth="10" />
            <path d="M404 -10 L404 330" strokeWidth="8" />
            <path d="M62 -10 L62 330" strokeWidth="8" />
          </g>
          <g stroke="#d6e2dc" strokeWidth="1.5" strokeDasharray="5 7">
            <path d="M198 -10 L198 330" />
            <path d="M-10 132 L490 132" />
          </g>

          {/* Small buildings */}
          <g fill="#d8e6de">
            <rect x="18" y="22" width="28" height="22" rx="3" />
            <rect x="92" y="26" width="36" height="26" rx="3" />
            <rect x="116" y="78" width="30" height="26" rx="3" />
            <rect x="240" y="26" width="38" height="24" rx="3" />
            <rect x="340" y="38" width="30" height="30" rx="3" />
            <rect x="424" y="24" width="34" height="22" rx="3" />
            <rect x="28" y="152" width="32" height="26" rx="3" />
            <rect x="112" y="158" width="36" height="28" rx="3" />
            <rect x="232" y="152" width="28" height="26" rx="3" />
            <rect x="350" y="152" width="34" height="34" rx="3" />
            <rect x="330" y="240" width="36" height="28" rx="3" />
            <rect x="426" y="242" width="30" height="26" rx="3" />
          </g>

          {/* Zone labels */}
          <text x="228" y="114" fill="#6a8a91" fontSize="9" fontFamily="monospace" letterSpacing="1.4">
            GULSHAN-E-IQBAL
          </text>
          <text x="24" y="294" fill="#6a8a91" fontSize="9" fontFamily="monospace" letterSpacing="1.4">
            BLOCK 7
          </text>
        </svg>

        {/* Healthy water point pins */}
        <MapPin style={{ left: "16%", top: "38%" }} tone="done" label="WP-1018" />
        <MapPin style={{ left: "72%", top: "22%" }} tone="done" label="WP-1031" />
        <MapPin style={{ left: "84%", top: "56%" }} tone="progress" label="WP-1039" />
        <MapPin style={{ left: "26%", top: "74%" }} tone="done" label="WP-1004" />

        {/* Faulty water point with ripple */}
        <div className="absolute left-[47%] top-[42%] -translate-x-1/2 -translate-y-1/2">
          <span className="ripple-ring absolute -inset-3 rounded-full border-2 border-coral/60" />
          <span
            className="ripple-ring absolute -inset-3 rounded-full border-2 border-coral/40"
            style={{ animationDelay: "1.1s" }}
          />
          <div className="relative flex items-center gap-1.5 rounded-full border-2 border-white bg-coral px-2.5 py-1.5 text-white shadow-[0_8px_20px_rgba(240,100,73,0.45)]">
            <Icon name="droplet" size={14} strokeWidth={2.4} />
            <span className="font-mono text-[0.65rem] font-bold">WP-1042</span>
          </div>
          <div className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-deep px-2 py-1 font-mono text-[0.6rem] font-semibold text-white shadow">
            Fault reported · 18m ago
          </div>
        </div>

        {/* Map controls */}
        <div className="absolute right-3 top-3 flex flex-col gap-1.5">
          <span className="grid h-7 w-7 place-items-center rounded-lg border border-line bg-white text-ink shadow-sm">
            <Icon name="search" size={14} />
          </span>
          <span className="grid h-7 w-7 place-items-center rounded-lg border border-line bg-white text-ink shadow-sm">
            <Icon name="layers" size={14} />
          </span>
        </div>

        <div className="absolute bottom-3 right-3 flex items-center gap-3 rounded-lg border border-line bg-white/95 px-2.5 py-1.5 font-mono text-[0.6rem] text-muted shadow-sm">
          <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-mint" /> Flowing</span>
          <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-amber" /> In repair</span>
          <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-coral" /> Fault</span>
        </div>
      </div>
    </div>
  );
}

function MapPin({
  style,
  tone,
  label,
}: {
  style: React.CSSProperties;
  tone: "done" | "progress";
  label: string;
}) {
  return (
    <div className="absolute -translate-x-1/2 -translate-y-1/2" style={style}>
      <div
        className={`grid h-6 w-6 place-items-center rounded-full border-2 border-white text-white shadow-md ${
          tone === "done" ? "bg-mint" : "bg-amber"
        }`}
      >
        <Icon name="droplet" size={12} strokeWidth={2.4} />
      </div>
      <span className="absolute left-1/2 top-full mt-0.5 -translate-x-1/2 whitespace-nowrap rounded bg-white/90 px-1 font-mono text-[0.55rem] font-semibold text-ink/70">
        {label}
      </span>
    </div>
  );
}

function PhotoIllustration() {
  return (
    <svg viewBox="0 0 112 92" className="h-full w-full" aria-hidden="true">
      <rect width="112" height="92" fill="#dfe9e5" />
      <path d="M0 62h112v30H0z" fill="#c9d8d2" />
      <rect x="34" y="16" width="44" height="62" rx="4" fill="#9fb6b3" />
      <rect x="40" y="24" width="32" height="40" rx="2" fill="#c3d4d0" />
      <path d="M56 64h-8v14h16V64h-8Z" fill="#7e9b99" />
      <rect x="26" y="52" width="60" height="7" rx="3.5" fill="#6d8b8a" />
      <path d="M86 52h14v6H86z" fill="#6d8b8a" />
      {/* Leaking water */}
      <path
        d="M99 58c0 7-4 12-4 16a4 4 0 0 0 8 0c0-4-4-9-4-16Z"
        fill="#56c7f4"
      />
      <ellipse cx="95" cy="80" rx="15" ry="5" fill="#8fd8f5" opacity="0.8" />
      <path d="M47 36h18M47 44h12" stroke="#7e9b99" strokeWidth="2" strokeLinecap="round" />
      {/* Fault marker */}
      <circle cx="86" cy="55" r="10" fill="#f06449" opacity="0.2" />
      <path d="M86 49v7" stroke="#c8472e" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="86" cy="60" r="1.5" fill="#c8472e" />
    </svg>
  );
}

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[540px] px-1 pb-10 pt-2 sm:px-4">
      {/* Decorative halo */}
      <div className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(86,199,244,0.16),transparent_66%)]" />

      <FieldMap />

      {/* Floating assignment chip */}
      <div className="float-slow absolute -right-1 top-[14%] hidden items-center gap-2.5 rounded-2xl border border-line bg-white px-3.5 py-2.5 shadow-[0_18px_40px_-16px_rgba(4,43,56,0.5)] sm:flex">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-amber/15 font-display text-[0.7rem] font-bold text-[#a86a05]">
          RA
        </span>
        <div>
          <p className="text-[0.72rem] font-bold text-ink">Assigned to R. Ahmed</p>
          <p className="font-mono text-[0.62rem] text-muted">Technician · ETA 2h</p>
        </div>
        <span className="h-2 w-2 rounded-full bg-amber" />
      </div>

      {/* Floating report card */}
      <div className="relative z-10 mx-auto -mt-12 w-[94%] rounded-[22px] border border-line bg-white p-4 shadow-[0_26px_60px_-18px_rgba(4,43,56,0.55)] sm:-mt-16 sm:w-[88%] sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-paper text-ink">
              <Icon name="qr" size={22} />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-display text-[0.92rem] font-bold text-ink">Fault reported</p>
                <StatusPill tone="alert">New</StatusPill>
              </div>
              <p className="mt-0.5 font-mono text-[0.66rem] text-muted">
                WP-1042 · Gulshan-e-Iqbal, Block 7
              </p>
            </div>
          </div>
          <span className="font-mono text-[0.62rem] text-muted">18m ago</span>
        </div>

        <div className="mt-4 flex gap-3">
          <div className="h-[86px] w-[108px] shrink-0 overflow-hidden rounded-xl border border-line">
            <PhotoIllustration />
          </div>
          <div className="flex-1">
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.12em] text-muted">
              Reporter note
            </p>
            <p className="mt-1 text-[0.83rem] leading-[1.5] text-ink">
              &ldquo;Water spurting near the main tap, pressure dropped for the whole block.&rdquo;
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-md bg-[#fff0ec] px-2 py-0.5 text-[0.65rem] font-semibold text-[#c8472e]">
                Leaking pipe
              </span>
              <span className="rounded-md bg-mist px-2 py-0.5 text-[0.65rem] font-semibold text-ocean">
                Photo attached
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-sky/30 bg-[#eef9fe] px-3 py-2.5">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-azure text-white">
            <Icon name="sparkles" size={15} />
          </span>
          <p className="text-[0.74rem] leading-[1.4] text-ink">
            <span className="font-bold">Gemini suggestion:</span> Likely damaged valve assembly
            <span className="ml-1 font-mono text-[0.66rem] text-ocean">· 82% match</span>
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
          <span className="flex items-center gap-1.5 font-mono text-[0.65rem] text-muted">
            <Icon name="shield" size={13} className="text-mint" />
            Ticket #PA-2481 created
          </span>
          <span className="inline-flex items-center gap-1.5 text-[0.74rem] font-bold text-ocean">
            Assign repair <Icon name="arrowRight" size={14} />
          </span>
        </div>
      </div>

      <DemoNote className="mt-4 text-center text-white/45">
        Illustrative figures · sample ticket layout
      </DemoNote>
    </div>
  );
}
