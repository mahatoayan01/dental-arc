import React from 'react';
import { IMAGE_ASSETS } from '../data/clinicData';

export function ImageCard({
  imageKey,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[4/3]',
  showBadge = true,
  eager = false,
}) {
  const asset = IMAGE_ASSETS[imageKey] || IMAGE_ASSETS.checkup;

  return (
    <figure className={`relative overflow-hidden bg-ivory-200 ${aspectClass} ${className}`}>
      <img
        src={asset.src}
        alt={asset.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`w-full h-full object-cover ${imgClassName}`}
      />
      {showBadge && asset.isSample && (
        <figcaption className="absolute bottom-2.5 left-2.5 right-2.5 flex justify-start pointer-events-none">
          <span className="inline-block rounded-full bg-navy-900/80 backdrop-blur-sm text-ivory-50 text-[10px] font-medium tracking-wide px-2.5 py-1">
            {asset.label}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
