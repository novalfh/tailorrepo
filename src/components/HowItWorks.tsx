const steps = [
  {
    step: "01",
    title: "Book your slot",
    description:
      "Pick a date and time that suits you. Tell us what you need — a new suit, alterations, or just advice.",
  },
  {
    step: "02",
    title: "We visit & measure",
    description:
      "Your tailor arrives with fabric swatches and tools, takes precise measurements and discusses your style.",
  },
  {
    step: "03",
    title: "Cut & crafted",
    description:
      "Your garment is hand-finished in our atelier, with progress updates sent straight to your phone.",
  },
  {
    step: "04",
    title: "Fitted at home",
    description:
      "We return for the final fitting and any tweaks, then deliver a garment that fits you perfectly.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 bg-brand-900 py-20 text-white md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">
            How it works
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            Four simple steps to the perfect fit
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            No showrooms, no waiting rooms. A seamless service designed entirely
            around your schedule.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.step}
              className="relative rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm"
            >
              <span className="font-serif text-4xl font-semibold text-brand-300">
                {s.step}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
