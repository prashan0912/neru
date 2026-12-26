import { useCallback, useState } from 'react';
import {
  HERO_MEDIA,
  OFFICIAL_PHOTO_CHANNELS,
  REAL_GALLERY_PHOTOS,
} from '../data/cafeData';
import { EditorialImage } from './EditorialImage';
import { Icon } from './Icons';
import { Lightbox } from './Lightbox';

export function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Pair real cafe storefront photo with the crisp hero dosa dish shot so the gallery
  // forms a balanced editorial showcase; adding more real photos to REAL_GALLERY_PHOTOS
  // expands the grid automatically.
  const galleryPhotos =
    REAL_GALLERY_PHOTOS.length === 1
      ? [
          REAL_GALLERY_PHOTOS[0],
          {
            id: 'hero-dosa-spread',
            src: HERO_MEDIA.src,
            alt: HERO_MEDIA.alt,
            caption: 'Golden ghee roast dosa with chutneys & sambar',
            width: HERO_MEDIA.width,
            height: HERO_MEDIA.height,
            aspect: 'portrait',
          },
        ]
      : REAL_GALLERY_PHOTOS;

  const hasPhotos = galleryPhotos.length > 0;

  const handleClose = useCallback(() => setLightboxIndex(null), []);
  const handlePrev = useCallback(() => {
    setLightboxIndex((current) =>
      current === null ? null : (current - 1 + galleryPhotos.length) % galleryPhotos.length
    );
  }, [galleryPhotos.length]);
  const handleNext = useCallback(() => {
    setLightboxIndex((current) =>
      current === null ? null : (current + 1) % galleryPhotos.length
    );
  }, [galleryPhotos.length]);

  return (
    <section
      id="gallery"
      className="border-y border-sesame bg-sandalwood/70 py-16 md:py-20 lg:py-24"
    >
      <div className="editorial-container">
        <div className="reveal flex flex-col justify-between gap-4 border-b border-sesame pb-7 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-sienna sm:text-xs">
              Food &amp; Cafe Gallery
            </p>
            <h2 className="mt-2.5 font-serif text-3xl font-medium leading-[1.15] tracking-[-0.01em] text-espresso sm:text-4xl lg:text-[2.5rem]">
              A Glimpse of Neru.
            </h2>
            <p className="mt-2 max-w-[50ch] text-base text-chicory">
              Good food, warm spaces and little moments worth enjoying.
            </p>
          </div>

          <p className="max-w-[34ch] text-xs leading-relaxed text-chicory md:text-right">
            Tap any photograph to view it full screen.
          </p>
        </div>

        {hasPhotos && (
          <>
            <div className="reveal mt-9 grid grid-cols-1 gap-5 md:grid-cols-12">
              {galleryPhotos.map((photo, index) => {
                const isWide =
                  galleryPhotos.length === 2 ? index === 0 : photo.aspect === 'landscape';
                const tileClass =
                  galleryPhotos.length === 2
                    ? isWide
                      ? 'md:col-span-7 aspect-[4/3]'
                      : 'md:col-span-5 aspect-[4/3] md:aspect-auto md:h-full'
                    : isWide
                    ? 'md:col-span-8 aspect-[4/3]'
                    : 'md:col-span-4 aspect-[3/4]';

                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className={`group relative block overflow-hidden rounded-[12px] border border-sesame bg-[#FFFDFA] text-left shadow-card transition-all duration-300 hover:shadow-card-hover ${tileClass}`}
                    aria-label={`Open photograph: ${photo.caption || photo.alt}`}
                  >
                    <EditorialImage
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      fallbackLabel="Neru Cafe"
                      fallbackSublabel="Civil Lines · Raipur"
                      className="h-full w-full"
                      imgClassName={`${
                        index === 0 ? 'object-center' : 'object-[50%_56%]'
                      } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                    />

                    {photo.caption && (
                      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-charcoal/80 via-charcoal/30 to-transparent px-5 pb-4 pt-12 text-sm font-medium text-alabaster">
                        <span>{photo.caption}</span>
                        <span className="shrink-0 text-[11px] uppercase tracking-[0.12em] text-sandalwood/90">
                          Expand
                        </span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <Lightbox
              photos={galleryPhotos}
              activeIndex={lightboxIndex}
              onClose={handleClose}
              onPrev={handlePrev}
              onNext={handleNext}
            />
          </>
        )}

        {/* Links to Browse More Real Cafe Photos */}
        <div className="reveal mt-8">
          <p className="mb-3.5 text-[11px] font-semibold uppercase tracking-eyebrow text-chicory">
            Explore More Real Photos
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {OFFICIAL_PHOTO_CHANNELS.map((channel) => (
              <a
                key={channel.id}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-[8px] border border-sesame bg-[#FFFDFA] px-4 py-3.5 text-sm font-medium text-espresso shadow-pill transition-colors duration-200 hover:border-terracotta/60"
              >
                <span className="flex items-center gap-2.5">
                  <Icon name={channel.icon} className="h-4 w-4 text-sienna" />
                  <span>{channel.platform}</span>
                </span>
                <Icon
                  name="arrow-up-right"
                  className="h-4 w-4 text-chicory transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sienna"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
