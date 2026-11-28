import { Logo } from "../components/Logo";
import { services, site } from "../content/site";

export function Footer() {
  return (
    <footer className="bg-ink text-bone">
      <div className="grid gap-12 border-t border-bone/10 px-5 py-16 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo inverted />
          <p className="mt-6 max-w-xs font-display text-3xl leading-tight">
            {site.brand.tagline}
          </p>
        </div>
        <div className="lg:col-span-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-bone/40">Index</p>
          <ul className="mt-4 space-y-2">
            {site.nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="hover:text-terracotta">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-bone/40">Scope</p>
          <ul className="mt-4 space-y-2">
            {services.map((s) => (
              <li key={s.id}>
                <a href="#services" className="hover:text-terracotta">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-bone/40">Studio</p>
          <p className="mt-4">{site.contact.personName}</p>
          <p className="mt-1 text-bone/70">{site.contact.addressLine}</p>
          <p className="mt-2">
            <a href={`tel:${site.contact.phone}`} className="text-bone/70 hover:text-terracotta">
              {site.contact.phoneLabel}
            </a>
          </p>
          <p>
            <a href={`mailto:${site.contact.email}`} className="text-bone/70 hover:text-terracotta">
              {site.contact.emailLabel}
            </a>
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-bone/10 px-5 py-6 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/40 md:px-10">
        <span>© {new Date().getFullYear()} {site.brand.name}</span>
        <span>Bengaluru, Karnataka</span>
        <span>Sheet 07 / End</span>
      </div>
    </footer>
  );
}
