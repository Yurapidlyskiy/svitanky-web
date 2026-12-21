import { cn } from '@project/common-ui';
import Image, { type StaticImageData } from 'next/image';

const TAPE = {
  blue: 'bg-brand-blue',
  sky: 'bg-brand-sky-soft',
  yellow: 'bg-brand-yellow',
};

export type PolaroidTape = keyof typeof TAPE;

type PolaroidProps = {
  alt: string;
  /** The card: its frame (padding) and anything on hover. */
  cardClassName?: string;
  /** The photo's height or aspect. */
  imageClassName?: string;
  position?: string;
  sizes: string;
  src: StaticImageData | string;
  tape: PolaroidTape;
  /** The tape's angle in degrees; without it, the caller's CSS turns it. */
  tapeAngle?: number;
  /** The tape's size; it hangs a third of its height above the card. */
  tapeClassName?: string;
};

/**
 * A polaroid's insides: the strip of coloured tape at its top and the white card with
 * the photo. The caller's `<figure>` places, tilts and sizes it (`relative` or
 * `absolute`). Used by the camps page: the hero's rope and the "what awaits" collage.
 */
export function Polaroid({
  alt,
  cardClassName,
  imageClassName,
  position,
  sizes,
  src,
  tape,
  tapeAngle,
  tapeClassName,
}: PolaroidProps) {
  return (
    <>
      <span
        aria-hidden="true"
        className={cn(
          'absolute top-0 left-1/2 z-2 -translate-x-1/2 -translate-y-1/3 rounded-[9px] shadow-[0_4px_8px_-4px_rgb(14_42_68/0.5)]',
          TAPE[tape],
          tapeClassName
        )}
        style={tapeAngle === undefined ? undefined : { rotate: `${tapeAngle}deg` }}
      />
      <div
        className={cn(
          'rounded-md bg-white shadow-[0_30px_44px_-26px_rgb(14_42_68/0.35),0_2px_4px_rgb(14_42_68/0.08)]',
          cardClassName
        )}
      >
        <Image
          alt={alt}
          className={cn('block w-full rounded-[2px] object-cover', imageClassName)}
          height={600}
          sizes={sizes}
          src={src}
          style={{ objectPosition: position }}
          width={600}
        />
      </div>
    </>
  );
}
