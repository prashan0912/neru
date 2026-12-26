import { SITE } from '../data/cafeData';
import { EditorialImage } from './EditorialImage';
import { Icon } from './Icons';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-sesame bg-[#F7F3EE]"
    >
      {/* Desktop: Edge-to-edge real Neru storefront photograph blended softly behind the left cream canvas */}
      <div className="relative mx-auto flex max-w-[1440px] flex-col lg:min-h-[540px] lg:flex-row lg:items-center xl:min-h-[580px]">
        {/* Right-bleeding Storefront Photo (desktop background layer) */}
        <div className="relative order-2 h-[300px] w-full sm:h-[380px] lg:absolute lg:inset-y-0 lg:right-0 lg:order-none lg:h-full lg:w-[60%] xl:w-[58%]">
          <EditorialImage
            src="/images/gallery/neru-cafe-front.jpg"
            alt="Neru – Pure South Indian Cafe storefront in Civil Lines, Raipur with warm cream signage, Hindi नेरु logo, carved wooden arch and cane-backed seating"
            width={1200}
            height={900}
            priority
            fallbackLabel="neru"
            fallbackSublabel="Pure South Indian Cafe · Raipur"
            className="h-full w-full bg-[#EFE9E1]"
            imgClassName="object-cover object-[center_14%]"
          />
          {/* Seamless cream gradient dissolve into the left hero column on desktop */}
          <div
            className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:left-0 lg:w-44 lg:bg-gradient-to-r lg:from-[#F7F3EE] lg:via-[#F7F3EE]/80 lg:to-transparent xl:w-56"
            aria-hidden="true"
          />
          {/* Subtle top blend on mobile */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#F7F3EE] to-transparent lg:hidden"
            aria-hidden="true"
          />
        </div>

        {/* Left Editorial Text Column */}
        <div className="editorial-container relative z-10 order-1 py-12 sm:py-16 lg:order-none lg:py-20">
          <div className="max-w-xl lg:max-w-[490px] xl:max-w-[530px]">
            <h1 className="font-serif text-[2.35rem] font-semibold uppercase leading-[1.08] tracking-[0.01em] text-espresso sm:text-5xl lg:text-[3.1rem] xl:text-[3.45rem]">
              South Indian Goodness, Made Fresh.
            </h1>

            <p className="mt-3 font-serif text-xl italic text-sienna sm:text-2xl">
              Pure Vegetarian · South Indian Cafe
            </p>

            <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.7] text-chicory sm:text-base">
              Discover the comforting flavours of South India at Neru. From crispy
              golden dosas to soft idlis and freshly brewed filter coffee, enjoy
              simple food made for everyday happiness.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 rounded-[5px] bg-sienna px-6 py-3 text-sm font-medium text-alabaster shadow-sm transition-colors duration-200 hover:bg-espresso"
              >
                <span>Explore Our Menu</span>
                <Icon name="arrow-right" className="h-4 w-4" />
              </a>

              <a
                href="#visit"
                className="inline-flex items-center justify-center gap-2 rounded-[5px] border border-espresso/25 bg-[#FFFDFA]/85 px-6 py-3 text-sm font-medium text-espresso transition-colors duration-200 hover:border-espresso hover:bg-[#FFFDFA]"
              >
                <span>Find Our Cafe</span>
              </a>
            </div>

            {/* Subtle Location Pill matching mockup */}
            <a
              href="#visit"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-sesame bg-[#FFFDFA]/95 px-4 py-2 text-xs font-medium text-espresso shadow-pill transition-colors hover:border-terracotta/60 hover:text-sienna sm:text-[13px]"
            >
              <Icon name="pin" className="h-3.5 w-3.5 text-sienna" />
              <span>{SITE.addressLine1}, Civil Lines, Raipur</span>
            </a>

            <p className="mt-4 text-xs font-medium tracking-[0.04em] text-chicory">
              Freshly prepared. Pure vegetarian. Full of flavour.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
