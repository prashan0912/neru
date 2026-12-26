import { BRAND_ATTRIBUTES, INTRO_MEDIA, SITE } from '../data/cafeData';
import { EditorialImage } from './EditorialImage';
import { Icon, KolamDivider } from './Icons';

export function BrandIntroSection() {
  return (
    <section
      id="about"
      className="border-y border-sesame bg-sandalwood/75 py-16 md:py-20 lg:py-24"
    >
      <div className="editorial-container">
        <div className="reveal grid items-center gap-10 rounded-[14px] border border-sesame bg-coffee p-7 text-alabaster shadow-card sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-amberwarm sm:text-xs">
              About Neru · {SITE.locationShort}
            </p>

            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.15] tracking-[-0.01em] text-alabaster sm:text-4xl lg:text-[2.6rem]">
              A Little Taste of South India.
            </h2>

            <KolamDivider tone="amber" className="my-5 text-amberwarm" />

            <p className="max-w-[54ch] text-[15px] leading-[1.75] text-sandalwood/90 sm:text-base">
              At Neru, we celebrate the simple joy of South Indian food. From
              traditional breakfast favourites to crispy dosas and comforting
              filter coffee, every visit is an invitation to enjoy familiar
              flavours in a welcoming setting.
            </p>

            <div className="mt-9 grid gap-6 border-t border-sandalwood/15 pt-7 sm:grid-cols-3">
              {BRAND_ATTRIBUTES.map((attr) => (
                <div key={attr.id} className="space-y-2">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-[5px] border border-amberwarm/35 text-amberwarm">
                    <Icon name={attr.icon} className="h-[18px] w-[18px]" />
                  </div>
                  <h3 className="font-serif text-lg font-medium text-alabaster">
                    {attr.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-sandalwood/80">
                    {attr.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Rounded Coffee Photo */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm overflow-hidden rounded-[10px] border border-sandalwood/20 bg-espresso p-2 shadow-sm">
              <EditorialImage
                src={INTRO_MEDIA.src}
                alt={INTRO_MEDIA.alt}
                width={INTRO_MEDIA.width}
                height={INTRO_MEDIA.height}
                tone="dark"
                fallbackLabel="Filter Coffee"
                fallbackSublabel="Served Warm · Civil Lines"
                className="aspect-[4/4] w-full rounded-[6px]"
                imgClassName="object-center"
              />
              <div className="flex items-center justify-between px-2 pb-1 pt-3 text-[11px] uppercase tracking-[0.14em] text-sandalwood/80">
                <span>Filter Coffee</span>
                <span className="tabular-price font-semibold text-amberwarm">₹40</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
