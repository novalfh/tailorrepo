import { SectionHeader } from "./Section";

const services = [
  {
    title: "Bespoke tailoring",
    description:
      "Suits, jackets and trousers cut from scratch to your exact measurements and chosen cloth.",
    icon: (
      <path d="M12 2l3 6 5 .5-4 4 1 6-5-3-5 3 1-6-4-4 5-.5z" />
    ),
  },
  {
    title: "Made-to-measure dresses",
    description:
      "Occasion wear, evening gowns and everyday dresses sewn to flatter your silhouette.",
    icon: (
      <path d="M9 3h6l-1 4 3 4-2 10H8L6 11l3-4-1-4z" />
    ),
  },
  {
    title: "Alterations & resizing",
    description:
      "Taking in, letting out, hemming and re-shaping so your wardrobe fits like new.",
    icon: (
      <>
        <path d="M3 6h18" />
        <path d="M3 12h18" />
        <path d="M3 18h12" />
        <circle cx="18" cy="18" r="2" />
      </>
    ),
  },
  {
    title: "Repairs & restoration",
    description:
      "Invisible mending, zip replacements and reviving treasured garments to last for years.",
    icon: (
      <>
        <path d="M14 4l6 6-9 9-6 1 1-6z" />
        <path d="M11 7l6 6" />
      </>
    ),
  },
  {
    title: "Corporate & uniforms",
    description:
      "On-site fittings for teams, staff uniforms and groomsmen — measured at your office.",
    icon: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-8 0v2" />
        <circle cx="12" cy="7" r="4" />
      </>
    ),
  },
  {
    title: "Wardrobe consultation",
    description:
      "Fabric guidance, styling advice and a fitting plan tailored to your lifestyle.",
    icon: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.3-4.3" />
      </>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:py-28">
      <SectionHeader
        eyebrow="What we do"
        title="Craftsmanship, brought home"
        description="From a first measurement to the final stitch, every service is performed where you are most comfortable."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <div
            key={s.title}
            className="group rounded-2xl border border-brand-100 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {s.icon}
              </svg>
            </span>
            <h3 className="mt-5 font-serif text-xl font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/65">
              {s.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
