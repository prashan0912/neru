import { NAV_LINKS, SITE } from '../data/cafeData';
import { Icon } from './Icons';

export function Footer() {
  return (
    <footer className="bg-coffee text-sandalwood">
      <div className="editorial-container py-16 md:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-alabaster"
            >
              <span className="font-wordmark text-3xl font-bold lowercase tracking-[0.04em]">
                neru
              </span>
              <span
                className="h-2 w-2 rounded-full bg-amberwarm"
                aria-hidden="true"
              />
            </a>
            <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-amberwarm">
              {SITE.tagline}
            </p>
            <p className="mt-4 max-w-[32ch] text-sm leading-relaxed text-sandalwood/80">
              Celebrating the comforting flavours of South India.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amberwarm">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sandalwood/85 transition-colors hover:text-alabaster"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amberwarm">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-sandalwood/85">
              <li>
                <a
                  href={SITE.phoneHref}
                  className="tabular-price transition-colors hover:text-alabaster"
                >
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="leading-relaxed">{SITE.locationShort}</li>
              <li>
                <a
                  href={SITE.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-amberwarm/95 transition-colors hover:text-alabaster"
                >
                  <span>Google Maps</span>
                  <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Ordering */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amberwarm">
              Social &amp; Ordering
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={SITE.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sandalwood/85 transition-colors hover:text-alabaster"
                >
                  <Icon name="instagram" className="h-4 w-4 text-amberwarm" />
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.links.zomatoOrder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sandalwood/85 transition-colors hover:text-alabaster"
                >
                  <span>Zomato</span>
                  <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.links.swiggy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sandalwood/85 transition-colors hover:text-alabaster"
                >
                  <span>Swiggy</span>
                  <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-sandalwood/15 bg-espresso/60">
        <div className="editorial-container flex flex-col items-center justify-between gap-2 py-5 text-center text-xs text-sandalwood/70 sm:flex-row sm:text-left">
          <p>© 2026 Neru – Pure South Indian Cafe. All rights reserved.</p>
          <p>Pure Vegetarian · Civil Lines, Raipur</p>
        </div>
      </div>
    </footer>
  );
}
