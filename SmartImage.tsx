import { useState } from 'react';
import { getPhoto, photoSrcSet, photoUrl, type PhotoKey } from '@/data/images';

interface SmartImageProps {
  photo: PhotoKey;
  className?: string;
  /** Sizes hint so the browser downloads the smallest sufficient file. */
  sizes?: string;
  /** Above-the-fold images skip lazy loading and get fetch priority. */
  priority?: boolean;
  width?: number;
  /** Overrides the registry alt text where surrounding copy needs something specific. */
  alt?: string;
  objectPosition?: string;
}

/**
 * Responsive Pexels image with a blur-up placeholder.
 *
 * The wrapper owns the aspect ratio; the img fills it with object-fit: cover so
 * cinematic crops hold at every breakpoint.
 */
export function SmartImage({
  photo,
  className = '',
  sizes = '100vw',
  priority = false,
  width = 1440,
  alt,
  objectPosition,
}: SmartImageProps) {
  const entry = getPhoto(photo);
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      src={photoUrl(entry.id, width)}
      srcSet={photoSrcSet(entry.id)}
      sizes={sizes}
      alt={alt ?? entry.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onLoad={() => setLoaded(true)}
      style={{ objectPosition: objectPosition ?? entry.position ?? '50% 50%' }}
      className={`h-full w-full object-cover transition-[opacity,filter] duration-700 ease-premium ${
        loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-md'
      } ${className}`}
    />
  );
}

interface FrameProps {
  photo: PhotoKey;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  width?: number;
  alt?: string;
  /** Adds a dark scrim so overlaid text keeps its contrast. */
  overlay?: 'none' | 'soft' | 'strong' | 'bottom' | 'left';
  objectPosition?: string;
}

const overlays: Record<NonNullable<FrameProps['overlay']>, string> = {
  none: '',
  soft: 'bg-ink/40',
  strong: 'bg-ink/65',
  bottom: 'bg-fade-bottom',
  left: 'bg-fade-left',
};

/**
 * Full-bleed background photograph behind a section's content.
 *
 * Kept separate from ImageFrame because that component owns `position: relative`
 * for its overlay — passing `absolute` in through className would lose the race
 * against Tailwind's own utility ordering.
 */
export function BackdropImage({
  photo,
  priority,
  className = '',
  overlayClassName,
}: {
  photo: PhotoKey;
  priority?: boolean;
  className?: string;
  /** Scrim above the photo, e.g. "bg-ink/90". */
  overlayClassName?: string;
}) {
  return (
    <div className={`absolute inset-0 -z-10 overflow-hidden bg-ink-700 ${className}`} aria-hidden="true">
      <SmartImage photo={photo} priority={priority} width={1920} sizes="100vw" alt="" />
      {overlayClassName && <div className={`absolute inset-0 ${overlayClassName}`} />}
    </div>
  );
}

/** Image plus its overlay, for hero and card use. */
export function ImageFrame({
  photo,
  className = '',
  imageClassName = '',
  sizes,
  priority,
  width,
  alt,
  overlay = 'none',
  objectPosition,
}: FrameProps) {
  return (
    <div className={`relative overflow-hidden bg-ink-700 ${className}`}>
      <SmartImage
        photo={photo}
        sizes={sizes}
        priority={priority}
        width={width}
        alt={alt}
        objectPosition={objectPosition}
        className={imageClassName}
      />
      {overlay !== 'none' && <div className={`pointer-events-none absolute inset-0 ${overlays[overlay]}`} aria-hidden="true" />}
    </div>
  );
}
