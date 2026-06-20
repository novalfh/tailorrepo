"use client";

import { useState } from "react";

const services = [
  "Bespoke tailoring",
  "Made-to-measure",
  "Alterations & resizing",
  "Repairs & restoration",
  "Corporate & uniforms",
  "Wardrobe consultation",
];

type Status = "idle" | "submitting" | "success" | "error";

export default function BookingForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError(null);

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as
          | { error?: string }
          | null;
        throw new Error(body?.error ?? "Something went wrong.");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-brand-200 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-brand-500 focus:ring-2 focus:ring-brand-200";

  return (
    <section id="book" className="scroll-mt-24 bg-brand-900 py-20 text-white md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">
            Book a visit
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            Let&apos;s find your perfect fit
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white/70">
            Tell us a little about what you need and your preferred time. We
            confirm every appointment within a few hours.
          </p>

          <ul className="mt-8 space-y-4 text-sm text-white/80">
            <li className="flex items-center gap-3">
              <Dot /> Same-week appointments available
            </li>
            <li className="flex items-center gap-3">
              <Dot /> No obligation — consultations are free
            </li>
            <li className="flex items-center gap-3">
              <Dot /> Evenings &amp; weekends on request
            </li>
          </ul>

          <div className="mt-10 space-y-1 text-sm text-white/60">
            <p>
              Prefer to talk?{" "}
              <a
                href="tel:+15550123456"
                className="font-semibold text-brand-300 hover:underline"
              >
                +1 (555) 012-3456
              </a>
            </p>
            <p>
              <a
                href="mailto:hello@maison-domicile.example.com"
                className="font-semibold text-brand-300 hover:underline"
              >
                hello@maison-domicile.example.com
              </a>
            </p>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 text-ink shadow-2xl sm:p-8">
          {status === "success" ? (
            <div className="flex h-full min-h-80 flex-col items-center justify-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              <h3 className="mt-5 font-serif text-2xl font-semibold">
                Request received!
              </h3>
              <p className="mt-2 max-w-sm text-sm text-ink/65">
                Thank you — we&apos;ll be in touch shortly to confirm your home
                visit.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-6 rounded-full border border-brand-300 px-6 py-2.5 text-sm font-semibold text-brand-800 hover:bg-brand-50"
              >
                Book another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name">
                  <input
                    name="name"
                    required
                    placeholder="Jane Doe"
                    className={inputClass}
                  />
                </Field>
                <Field label="Phone">
                  <input
                    name="phone"
                    type="tel"
                    required
                    placeholder="+1 555 012 3456"
                    className={inputClass}
                  />
                </Field>
              </div>

              <Field label="Email">
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="jane@example.com"
                  className={inputClass}
                />
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Service">
                  <select name="service" required defaultValue="" className={inputClass}>
                    <option value="" disabled>
                      Select a service
                    </option>
                    {services.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Preferred date">
                  <input name="date" type="date" required className={inputClass} />
                </Field>
              </div>

              <Field label="Your address">
                <input
                  name="address"
                  required
                  placeholder="Where should we visit?"
                  className={inputClass}
                />
              </Field>

              <Field label="Notes (optional)">
                <textarea
                  name="notes"
                  rows={3}
                  placeholder="Tell us about the garment or occasion…"
                  className={`${inputClass} resize-none`}
                />
              </Field>

              {status === "error" && error && (
                <p className="rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full rounded-full bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "submitting"
                  ? "Sending…"
                  : "Request my home visit"}
              </button>
              <p className="text-center text-xs text-ink/45">
                By submitting you agree to be contacted about your appointment.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink/55">
        {label}
      </span>
      {children}
    </label>
  );
}

function Dot() {
  return (
    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-700/60 text-brand-200">
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </span>
  );
}
