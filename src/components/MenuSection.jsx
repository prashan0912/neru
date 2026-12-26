import { useMemo, useRef, useState } from 'react';
import { MENU_CATEGORIES, MENU_DISCLAIMER } from '../data/cafeData';
import { KolamDivider } from './Icons';

const ALL_TAB_ID = 'all';

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(ALL_TAB_ID);
  const tabRefs = useRef([]);

  const tabs = useMemo(
    () => [
      { id: ALL_TAB_ID, label: 'All Items' },
      ...MENU_CATEGORIES.map((category) => ({
        id: category.id,
        label: category.title,
      })),
    ],
    []
  );

  const visibleCategories = useMemo(() => {
    if (activeCategory === ALL_TAB_ID) return MENU_CATEGORIES;
    return MENU_CATEGORIES.filter((category) => category.id === activeCategory);
  }, [activeCategory]);

  const handleTabKeyDown = (event, index) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + delta + tabs.length) % tabs.length;
    setActiveCategory(tabs[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="menu"
      className="bg-alabaster py-16 md:py-20 lg:py-24"
    >
      <div className="editorial-container">
        {/* Section Heading */}
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-sienna sm:text-xs">
            Pure Vegetarian Menu
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.15] tracking-[-0.01em] text-espresso sm:text-4xl lg:text-[2.75rem]">
            Our Menu
          </h2>
          <p className="mt-3 text-base text-chicory">
            Simple favourites. South Indian comfort.
          </p>
          <KolamDivider
            tone="terracotta"
            className="mt-6 justify-center text-terracotta"
          />
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="reveal mt-10 flex flex-wrap items-center justify-center gap-2 border-b border-sesame pb-5"
        >
          {tabs.map((tab, index) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`menu-tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls="menu-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveCategory(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`rounded-full border px-4 py-2 text-xs font-medium tracking-[0.04em] transition-colors duration-200 sm:text-sm ${isActive
                    ? 'border-sienna bg-sienna text-alabaster'
                    : 'border-sesame bg-[#FFFDFA] text-chicory hover:border-terracotta/60 hover:text-espresso'
                  }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Menu List Container */}
        <div
          id="menu-panel"
          role="tabpanel"
          aria-labelledby={`menu-tab-${activeCategory}`}
          className="mx-auto mt-10 max-w-5xl rounded-[14px] border border-sesame bg-[#FFFDFA] p-6 shadow-card sm:p-10 lg:p-12"
        >
          <div
            className={`grid gap-x-12 gap-y-11 ${visibleCategories.length > 1 ? 'md:grid-cols-2' : 'grid-cols-1 max-w-xl mx-auto'
              }`}
          >
            {visibleCategories.map((category) => (
              <div key={category.id}>
                <div className="flex items-baseline justify-between border-b border-espresso/20 pb-3">
                  <h3 className="font-serif text-2xl font-medium text-espresso">
                    {category.title}
                  </h3>
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-chicory">
                    {category.items.length} items
                  </span>
                </div>

                <ul className="mt-2 divide-y divide-sesame/75">
                  {category.items.map((item) => (
                    <li
                      key={`${category.id}-${item.name}`}
                      className="flex items-baseline justify-between gap-4 py-3.5"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[15px] font-medium text-espresso sm:text-base">
                          {item.name}
                        </span>
                        {item.signature && (
                          <span className="inline-flex items-center gap-1 rounded-[2px] border border-terracotta/40 bg-terracotta/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-sienna">
                            <span
                              className="h-1 w-1 rounded-full bg-terracotta"
                              aria-hidden="true"
                            />
                            Signature
                          </span>
                        )}
                      </div>

                      <span className="tabular-price shrink-0 text-[15px] font-semibold text-espresso sm:text-base">
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Disclaimer */}
          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-sesame pt-6 text-xs text-chicory sm:flex-row sm:items-center">
            <p>{MENU_DISCLAIMER}</p>
            <p className="shrink-0 font-medium text-sienna">
              Dine-in &amp; Takeaway · Pure Veg
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
