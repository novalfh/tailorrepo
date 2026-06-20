import Image from "next/image";
import { SectionHeader } from "./Section";

const pieces = [
  {
    name: "Tailored business suit",
    tag: "Bespoke",
    src: "/images/gallery-business-suit.jpg",
  },
  {
    name: "Blue tweed three-piece",
    tag: "Bespoke",
    src: "/images/gallery-tweed.jpg",
  },
  {
    name: "Windowpane blazer",
    tag: "Made-to-measure",
    src: "/images/gallery-windowpane.jpg",
  },
  {
    name: "Made-to-measure womenswear",
    tag: "Made-to-measure",
    src: "/images/gallery-womenswear.jpg",
  },
  {
    name: "Smart-casual ensemble",
    tag: "Everyday",
    src: "/images/gallery-casual.jpg",
  },
  {
    name: "Hand-finished knitwear",
    tag: "Occasion",
    src: "/images/gallery-knitwear.jpg",
  },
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
        {pieces.map((p, i) => (
          <figure
            key={p.name}
            className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-brand-100 shadow-sm"
          >
            <Image
              src={p.src}
              alt={p.name}
              fill
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority={i < 3}
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent"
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
