import { SITE } from '../data/cafeData';
import { Icon, KolamDivider } from './Icons';

export function DeliverySection() {
  return (
    <section
      id="order-online"
      className="bg-alabaster py-16 md:py-20"
    >
      <div className="editorial-container">
        <div className="reveal mx-auto max-w-3xl rounded-[14px] border border-sesame bg-[#FFFDFA] px-6 py-12 text-center shadow-card sm:px-12 sm:py-14">
          <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-sienna sm:text-xs">
            Delivery Partners
          </p>

          <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.15] tracking-[-0.01em] text-espresso sm:text-4xl lg:text-[2.6rem]">
            Craving Something Delicious?
          </h2>

          <KolamDivider
            tone="terracotta"
            className="my-5 justify-center text-terracotta"
          />

          <p className="mx-auto max-w-[50ch] text-base leading-[1.7] text-chicory">
            Enjoy Neru&apos;s favourites wherever you are. Explore our menu and
            order through your preferred delivery platform.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={SITE.links.zomatoOrder}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-sienna px-7 py-3.5 text-sm font-medium text-alabaster transition-colors duration-200 hover:bg-espresso"
            >
              <span>Order on Zomato</span>
              <Icon name="arrow-up-right" className="h-4 w-4" />
            </a>

            <a
              href={SITE.links.swiggy}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-espresso bg-espresso px-7 py-3.5 text-sm font-medium text-alabaster transition-colors duration-200 hover:border-sienna hover:bg-sienna"
            >
              <span>Order on Swiggy</span>
              <Icon name="arrow-up-right" className="h-4 w-4" />
            </a>
          </div>

          <p className="mt-6 text-xs text-chicory">
            Orders are completed externally on Zomato or Swiggy in a new tab.
          </p>
        </div>
      </div>
    </section>
  );
}
