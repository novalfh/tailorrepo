import { SectionHeader } from "./Section";

const pieces = [
  { name: "Two-piece navy suit", tag: "Bespoke", from: "from-brand-700 to-brand-900" },
  { name: "Silk evening gown", tag: "Made-to-measure", from: "from-brand-500 to-brand-700" },
  { name: "Tweed overcoat", tag: "Bespoke", from: "from-brand-800 to-brand-900" },
  { name: "Linen summer dress", tag: "Made-to-measure", from: "from-brand-400 to-brand-600" },
  { name: "Wedding waistcoat", tag: "Occasion", from: "from-brand-600 to-brand-800" },
  { name: "Tailored work shirt", tag: "Everyday", from: "from-brand-500 to-brand-800" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:py-28">
      <SectionHeader
        eyebrow="Our work"
        title="A selection of recent pieces"
        description="Every garment below began as a measurement taken in a client's living room."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {pieces.map((p) => (
          <figure
            key={p.name}
            className="group relative aspect-[4/5] overflow-hidden rounded-2xl shadow-sm"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${p.from} transition-transform duration-500 group-hover:scale-105`}
            />
            <div
              aria-hidden
              className="absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(135deg, #ffffff33 0 1px, transparent 1px 12px)",
              }}
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
              <div>
                <span className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide backdrop-blur">
                  {p.tag}
                </span>
                <p className="mt-2 font-serif text-lg font-medium">{p.name}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
