import { useEffect } from 'react';
import { Icon } from './Icons';

export function Lightbox({ photos, activeIndex, onClose, onPrev, onNext }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < photos.length;
  const current = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft' && photos.length > 1) onPrev();
      if (event.key === 'ArrowRight' && photos.length > 1) onNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose, onPrev, onNext, photos.length]);

  if (!isOpen || !current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.caption || current.alt || 'Gallery image preview'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      {/* Close Button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close image viewer"
        className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-alabaster/25 bg-charcoal/70 text-alabaster transition-colors hover:border-alabaster hover:bg-charcoal sm:right-6 sm:top-6"
      >
        <Icon name="close" className="h-5 w-5" />
      </button>

      {/* Previous Button */}
      {photos.length > 1 && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onPrev();
          }}
          aria-label="Previous photograph"
          className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-alabaster/25 bg-charcoal/70 text-alabaster transition-colors hover:border-alabaster hover:bg-charcoal sm:left-6"
        >
          <Icon name="chevron-left" className="h-5 w-5" />
        </button>
      )}

      {/* Active Image Container */}
      <figure
        className="flex max-h-[86vh] max-w-5xl flex-col items-center justify-center"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={current.src}
          alt={current.alt}
          width={current.width}
          height={current.height}
          className="max-h-[76vh] w-auto rounded-[2px] object-contain"
        />
        {(current.caption || photos.length > 1) && (
          <figcaption className="mt-4 flex w-full items-center justify-between gap-6 text-sm text-sandalwood/90">
            <span>{current.caption || current.alt}</span>
            <span className="tabular-price shrink-0 text-xs tracking-widest text-sandalwood/65">
              {activeIndex + 1} / {photos.length}
            </span>
          </figcaption>
        )}
      </figure>

      {/* Next Button */}
      {photos.length > 1 && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onNext();
          }}
          aria-label="Next photograph"
          className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-alabaster/25 bg-charcoal/70 text-alabaster transition-colors hover:border-alabaster hover:bg-charcoal sm:right-6"
        >
          <Icon name="chevron-right" className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
