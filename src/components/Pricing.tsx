import { SectionHeader } from "./Section";

const tiers = [
  {
    name: "Essentials",
    price: "$39",
    unit: "/ visit",
    description: "Perfect for quick alterations and small repairs at home.",
    features: [
      "Home visit & consultation",
      "Up to 3 alteration items",
      "48-hour turnaround",
      "Free re-fitting",
    ],
    featured: false,
    cta: "Book essentials",
  },
  {
    name: "Made-to-measure",
    price: "$240",
    unit: "/ garment",
    description: "A garment cut to your measurements from a fabric you choose.",
    features: [
      "Everything in Essentials",
      "Personal fabric selection",
      "Two fittings at home",
      "Style & wardrobe advice",
      "Progress updates by phone",
    ],
    featured: true,
    cta: "Start made-to-measure",
  },
  {
    name: "Full bespoke",
    price: "From $690",
    unit: "/ suit",
    description: "Hand-crafted tailoring built entirely from scratch, just for you.",
    features: [
      "Everything in Made-to-measure",
      "Hand-cut individual pattern",
      "Premium cloth library",
      "Three fittings at home",
      "Lifetime alteration support",
    ],
    featured: false,
    cta: "Enquire about bespoke",
  },
];

function Check() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 shrink-0"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 bg-brand-50/60 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="Pricing"
          title="Transparent, no surprises"
          description="Home visits within the city are included. Travel beyond is quoted upfront before we book."
        />

        <div className="mt-14 grid items-start gap-6 lg:grid-cols-3">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`relative flex flex-col rounded-3xl border p-8 ${
                t.featured
                  ? "border-brand-600 bg-white shadow-xl shadow-brand-600/10 lg:-mt-4 lg:mb-4"
                  : "border-brand-100 bg-white shadow-sm"
              }`}
            >
              {t.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                  Most popular
                </span>
              )}
              <h3 className="font-serif text-xl font-semibold">{t.name}</h3>
              <p className="mt-3 flex items-baseline gap-1">
                <span className="font-serif text-4xl font-semibold text-brand-700">
                  {t.price}
                </span>
                <span className="text-sm text-ink/50">{t.unit}</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">
                {t.description}
              </p>

              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-ink/75">
                    <span className="text-brand-600">
                      <Check />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#book"
                className={`mt-8 rounded-full px-6 py-3 text-center text-sm font-semibold transition-colors ${
                  t.featured
                    ? "bg-brand-600 text-white hover:bg-brand-700"
                    : "border border-brand-300 text-brand-800 hover:bg-brand-50"
                }`}
              >
                {t.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
