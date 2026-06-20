import { SectionHeader } from "./Section";

const reviews = [
  {
    quote:
      "Élise turned three of my old suits into pieces I actually want to wear again — and I never left the house. Astonishing eye for fit.",
    name: "James A.",
    role: "Banker, downtown",
  },
  {
    quote:
      "My wedding dress was made entirely from fittings in my own living room. Stress-free, personal, and absolutely flawless on the day.",
    name: "Priya N.",
    role: "Bride",
  },
  {
    quote:
      "We had the whole groomsmen party measured at the office in one afternoon. Every jacket fit perfectly. Worth every penny.",
    name: "Marcus T.",
    role: "Best man",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-brand-500">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2l3 6 5 .5-4 4 1 6-5-3-5 3 1-6-4-4 5-.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:py-28">
      <SectionHeader
        eyebrow="Reviews"
        title="Loved by clients across the city"
      />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {reviews.map((r) => (
          <figure
            key={r.name}
            className="flex flex-col rounded-2xl border border-brand-100 bg-white p-7 shadow-sm"
          >
            <Stars />
            <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink/75">
              “{r.quote}”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 font-serif font-semibold text-brand-700">
                {r.name.charAt(0)}
              </span>
              <div>
                <p className="text-sm font-semibold">{r.name}</p>
                <p className="text-xs text-ink/55">{r.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
