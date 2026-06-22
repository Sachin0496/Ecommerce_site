import { useState } from 'react';

// Zero-CLS image: the wrapper reserves space via aspect-ratio; a sand skeleton
// shows until the image decodes, then it fades in. Lazy + async by default.
export default function ImageFrame({
  src,
  alt = '',
  ratio = '4 / 5',
  className = '',
  imgClassName = '',
  eager = false,
  sizes,
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-beige ${className}`}
      style={{ aspectRatio: ratio }}
    >
      {/* Skeleton */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          loaded ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          background:
            'linear-gradient(100deg, #EFE7DA 30%, #F4EEE3 50%, #EFE7DA 70%)',
        }}
        aria-hidden
      />
      {src && (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          fetchpriority={eager ? 'high' : 'auto'}
          sizes={sizes}
          onLoad={() => setLoaded(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-soft-out ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}
