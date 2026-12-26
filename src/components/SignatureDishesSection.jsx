import { SIGNATURE_DISHES } from '../data/cafeData';
import { EditorialImage } from './EditorialImage';
import { Icon } from './Icons';

const IMAGE_FOCUS = {
  'neru-ghee-dosa': 'object-center',
  'podi-masala-dosa': 'object-center',
  'ghee-podi-idli': 'object-[50%_68%]',
  'medu-vada': 'object-[50%_68%]',
};

export function SignatureDishesSection() {
  return (
    <section
      id="signatures"
      className="bg-alabaster py-16 md:py-20 lg:py-24"
    >
      <div className="editorial-container">
        <div className="reveal mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-medium leading-[1.15] tracking-[-0.01em] text-espresso sm:text-4xl lg:text-[2.5rem]">
            Made to Make You Hungry.
          </h2>
          <p className="mt-2.5 text-base text-chicory">
            Explore some of our South Indian favourites.
          </p>
        </div>

        <div className="reveal mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SIGNATURE_DISHES.map((dish) => (
            <article
              key={dish.id}
              className="group flex flex-col overflow-hidden rounded-[10px] border border-sesame/90 bg-[#FFFDFA] shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover"
            >
              <div className="overflow-hidden bg-sandalwood">
                <EditorialImage
                  src={dish.image}
                  alt={dish.alt}
                  width={900}
                  height={720}
                  fallbackLabel={dish.name}
                  fallbackSublabel={`${dish.price} · Pure Veg`}
                  className="aspect-[5/4] w-full"
                  imgClassName={`${
                    IMAGE_FOCUS[dish.id] || 'object-center'
                  } transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-[1.18rem] font-semibold leading-snug text-espresso">
                    {dish.name}
                  </h3>
                  <span className="tabular-price shrink-0 text-[15px] font-semibold text-sienna">
                    {dish.price}
                  </span>
                </div>
                {dish.description && (
                  <p className="mt-1.5 text-sm leading-relaxed text-chicory">
                    {dish.description}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-9 text-center">
          <a
            href="#menu"
            className="inline-flex items-center gap-2 text-sm font-medium text-sienna transition-colors hover:text-espresso"
          >
            <span>Explore Complete Menu</span>
            <Icon name="arrow-right" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
