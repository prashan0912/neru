import { WHY_NERU_ITEMS } from '../data/cafeData';
import { Icon } from './Icons';

export function WhyNeruSection() {
  return (
    <section
      id="why-neru"
      className="bg-alabaster py-16 md:py-20"
    >
      <div className="editorial-container">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-sienna sm:text-xs">
            Why Visit Neru
          </p>
          <h2 className="mt-2.5 font-serif text-3xl font-medium leading-[1.15] tracking-[-0.01em] text-espresso sm:text-4xl lg:text-[2.45rem]">
            Your Everyday South Indian Favourite.
          </h2>
        </div>

        <div className="reveal mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_NERU_ITEMS.map((item) => (
            <div
              key={item.number}
              className="flex flex-col rounded-[10px] border border-sesame bg-[#FFFDFA] p-6 shadow-pill"
            >
              <div className="flex items-center justify-between">
                <span className="tabular-price text-xs font-semibold tracking-[0.16em] text-sienna">
                  {item.number}
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sandalwood/80 text-sienna">
                  <Icon
                    name={item.icon}
                    className="h-[18px] w-[18px]"
                    strokeWidth={1.5}
                  />
                </span>
              </div>
              <h3 className="mt-5 font-serif text-xl font-medium text-espresso">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-chicory">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
