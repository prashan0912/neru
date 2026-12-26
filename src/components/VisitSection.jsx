import { SITE } from '../data/cafeData';
import { Icon } from './Icons';

export function VisitSection() {
  return (
    <section
      id="visit"
      className="border-y border-sesame bg-sandalwood/70 py-16 md:py-20 lg:py-24"
    >
      <div className="editorial-container">
        <div className="reveal overflow-hidden rounded-[14px] border border-sesame bg-[#FFFDFA] shadow-card">
          <div className="grid lg:grid-cols-12">
            {/* Left Info Panel */}
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5 lg:p-12">
              <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-sienna sm:text-xs">
                Visit Us in Raipur
              </p>
              <h2 className="mt-2.5 font-serif text-3xl font-medium leading-[1.15] tracking-[-0.01em] text-espresso sm:text-4xl">
                Come Visit Us.
              </h2>

              <p className="mt-2 font-serif text-lg font-medium text-espresso/85">
                {SITE.fullName}
              </p>

              <dl className="mt-6 divide-y divide-sesame/80 border-y border-sesame/80">
                <div className="flex items-start gap-3.5 py-4">
                  <span className="mt-0.5 text-sienna">
                    <Icon name="pin" className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-chicory">
                      Address
                    </dt>
                    <dd className="mt-0.5 text-sm leading-relaxed text-espresso sm:text-[15px]">
                      {SITE.addressLine1}, {SITE.addressLine2}
                    </dd>
                    <dd className="mt-1 text-xs text-chicory">
                      Landmark: {SITE.landmark}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-4">
                  <span className="mt-0.5 text-sienna">
                    <Icon name="phone" className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-chicory">
                      Phone
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={SITE.phoneHref}
                        className="tabular-price text-[15px] font-medium text-espresso underline-offset-4 hover:text-sienna hover:underline"
                      >
                        {SITE.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-4">
                  <span className="mt-0.5 text-sienna">
                    <Icon name="clock" className="h-[18px] w-[18px]" />
                  </span>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-chicory">
                      Opening Hours
                    </dt>
                    <dd className="mt-0.5 text-[15px] font-medium text-espresso">
                      {SITE.hoursDisplay}
                    </dd>
                    <dd className="mt-0.5 text-xs text-chicory">
                      Hours may vary on public holidays. Call to confirm.
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={SITE.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-[5px] bg-sienna px-5 py-3 text-sm font-medium text-alabaster transition-colors duration-200 hover:bg-espresso"
                >
                  <Icon name="pin" className="h-4 w-4" />
                  <span>Get Directions</span>
                  <Icon name="arrow-up-right" className="h-4 w-4" />
                </a>

                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-[5px] border border-espresso/25 bg-alabaster px-5 py-3 text-sm font-medium text-espresso transition-colors duration-200 hover:border-espresso hover:bg-sandalwood/70"
                >
                  <Icon name="phone" className="h-4 w-4 text-sienna" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            {/* Right Live Embedded Google Map filling cleanly to the card edge */}
            <div className="relative flex flex-col border-t border-sesame bg-sandalwood lg:col-span-7 lg:border-l lg:border-t-0">
              <div className="relative min-h-[340px] flex-1 w-full bg-sandalwood sm:min-h-[400px] lg:min-h-[480px]">
                <iframe
                  title="Location map for Neru – Pure South Indian Cafe, Civil Lines, Raipur"
                  src={SITE.links.googleMapsEmbed}
                  className="h-full w-full min-h-[340px] border-0 sm:min-h-[400px] lg:min-h-[480px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-sesame bg-[#F7F1E8] px-5 py-3.5 sm:px-6">
                <p className="tabular-price text-xs text-chicory">
                  <span className="font-semibold text-espresso">
                    {SITE.addressLine1}
                  </span>{' '}
                  · {SITE.coordinates}
                </p>
                <a
                  href={SITE.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.1em] text-sienna transition-colors hover:text-espresso"
                >
                  <span>Open in Google Maps</span>
                  <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
