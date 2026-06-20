export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-brand-100 bg-cream">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 font-serif text-lg font-semibold text-white">
                M
              </span>
              <span className="font-serif text-lg font-semibold tracking-tight">
                Maison à Domicile
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink/60">
              A master tailor who comes to your home. Bespoke tailoring,
              made-to-measure and alterations at your door.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <FooterCol
              title="Explore"
              links={[
                { href: "#services", label: "Services" },
                { href: "#how", label: "How it works" },
                { href: "#gallery", label: "Gallery" },
                { href: "#pricing", label: "Pricing" },
              ]}
            />
            <FooterCol
              title="Company"
              links={[
                { href: "#reviews", label: "Reviews" },
                { href: "#book", label: "Book a visit" },
                { href: "#top", label: "Back to top" },
              ]}
            />
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                Contact
              </h4>
              <ul className="mt-4 space-y-2 text-sm text-ink/65">
                <li>
                  <a
                    href="tel:+15550123456"
                    className="hover:text-brand-700"
                  >
                    +1 (555) 012-3456
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:hello@maison-domicile.example.com"
                    className="hover:text-brand-700"
                  >
                    hello@maison-domicile.example.com
                  </a>
                </li>
                <li>Mon–Sat, 9am–7pm</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-brand-100 pt-6 text-xs text-ink/50 sm:flex-row">
          <p>© {year} Maison à Domicile. All rights reserved.</p>
          <p>Crafted with care, delivered to your door.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-wide text-ink/50">
        {title}
      </h4>
      <ul className="mt-4 space-y-2 text-sm text-ink/65">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="hover:text-brand-700">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
