const stats = [
  { value: "12+", label: "Years tailoring" },
  { value: "4,800", label: "Home visits" },
  { value: "48h", label: "Avg. turnaround" },
  { value: "4.9★", label: "Client rating" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-cream to-cream"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-40 h-80 w-80 rounded-full bg-brand-100/60 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-700">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            We come to you
          </span>

          <h1 className="mt-6 font-serif text-4xl leading-tight font-semibold tracking-tight sm:text-5xl md:text-6xl">
            A master tailor,
            <br />
            <span className="text-brand-600">at your doorstep.</span>
          </h1>

          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/70">
            Bespoke suits, dresses, alterations and repairs — measured, fitted
            and delivered in the comfort of your home. No queues, no commute,
            just a perfect fit.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#book"
              className="rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-brand-600/20 transition-colors hover:bg-brand-700"
            >
              Book a home visit
            </a>
            <a
              href="#how"
              className="rounded-full border border-brand-300 bg-white/60 px-7 py-3.5 text-sm font-semibold text-brand-800 transition-colors hover:bg-white"
            >
              How it works
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-4 gap-4 border-t border-brand-100 pt-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-serif text-2xl font-semibold text-brand-700 sm:text-3xl">
                  {s.value}
                </dt>
                <dd className="mt-1 text-xs text-ink/60 sm:text-sm">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative animate-fade-up [animation-delay:120ms]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-brand-900 shadow-2xl shadow-brand-900/30">
            <div
              aria-hidden
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, #ffffff22 0 2px, transparent 2px 14px)",
              }}
            />
            <div className="absolute inset-0 flex flex-col justify-between p-8 text-white">
              <svg
                width="44"
                height="44"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="opacity-90"
              >
                <circle cx="6" cy="6" r="3" />
                <circle cx="6" cy="18" r="3" />
                <line x1="20" y1="4" x2="8.12" y2="15.88" />
                <line x1="14.47" y1="14.48" x2="20" y2="20" />
                <line x1="8.12" y1="8.12" x2="12" y2="12" />
              </svg>
              <div>
                <p className="font-serif text-2xl font-medium leading-snug">
                  “Tailoring is not a luxury of time — it should fit your life.”
                </p>
                <p className="mt-3 text-sm text-white/70">
                  — Élise Moreau, Master Tailor
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-brand-100 bg-white px-5 py-4 shadow-xl sm:block">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">
              Next available
            </p>
            <p className="mt-1 font-serif text-lg font-semibold text-brand-700">
              Tomorrow, 10:00 AM
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
