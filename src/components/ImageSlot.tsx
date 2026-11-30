import { useState } from 'react';
import type { GalleryImage } from '../data/projects';

interface ImageSlotProps {
  image?: GalleryImage;
  src?: string;
  title: string;
  index?: number;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function ImageSlot({ image, src, title, index, className = '', loading = 'lazy' }: ImageSlotProps) {
  const imageSrc = src ?? image?.src;
  const [failedSrc, setFailedSrc] = useState<string>();
  const number = index === undefined ? '' : String(index + 1).padStart(2, '0');

  return (
    <div className={`image-slot ${className}`}>
      {imageSrc && failedSrc !== imageSrc ? (
        <img src={imageSrc} alt={title} loading={loading} decoding="async" onError={() => setFailedSrc(imageSrc)} />
      ) : (
        <div className="image-placeholder" role="img" aria-label={`Screenshot placeholder for ${title}`}>
          <span className="placeholder-corner" aria-hidden="true" />
          <span className="placeholder-label">{number ? `SLOT ${number}` : 'PROJECT PREVIEW'}</span>
          <span className="placeholder-title">Screenshot<br />to be supplied</span>
          <span className="placeholder-foot">PROJECT IMAGE</span>
        </div>
      )}
    </div>
  );
}
