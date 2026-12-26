import { useEffect, useRef, useState } from 'react';

/**
 * Editorial image wrapper that preserves aspect ratio (zero CLS) and falls back
 * gracefully to a calm tonal placeholder if a local image asset is not yet added.
 */
export function EditorialImage({
  src,
  alt,
  width = 900,
  height = 1200,
  priority = false,
  className = '',
  imgClassName = '',
  fallbackLabel = 'Neru',
  fallbackSublabel = 'Pure Vegetarian · South Indian',
  tone = 'light',
}) {
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    if (priority && imgRef.current) {
      imgRef.current.setAttribute('fetchpriority', 'high');
    }
  }, [priority]);

  const fallbackBg =
    tone === 'dark'
      ? 'bg-espresso text-sandalwood border-sandalwood/15'
      : 'bg-sandalwood text-espresso border-sesame';

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center border px-6 text-center ${fallbackBg} ${className}`}
      >
        <div
          className={`mb-4 flex h-11 w-11 items-center justify-center rounded-full border ${
            tone === 'dark' ? 'border-amberwarm/40' : 'border-terracotta/50'
          }`}
          aria-hidden="true"
        >
          <span
            className={`h-2.5 w-2.5 rotate-45 border ${
              tone === 'dark' ? 'border-amberwarm' : 'border-terracotta'
            }`}
          />
        </div>
        <p className="font-serif text-xl tracking-wide">{fallbackLabel}</p>
        <p
          className={`mt-2 text-[11px] uppercase tracking-eyebrow ${
            tone === 'dark' ? 'text-sandalwood/70' : 'text-chicory'
          }`}
        >
          {fallbackSublabel}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-sandalwood ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
