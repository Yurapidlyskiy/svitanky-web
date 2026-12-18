import type { CSSProperties } from 'react';

import { Polaroid } from '@/shared/ui';

import type { RopePhoto } from './content';

// `--pw` (its width) and the stage unit (`--k` below 1100, `--u` above) come from the
// stage. Phones: centred; tablets: centred on `--tx`; desktop: top-left in stage px.
const FIGURE =
  'polaroid group absolute top-[calc(var(--top-m)*var(--k))] left-1/2 m-0 -ml-[calc(var(--pw)/2)] w-(--pw) ' +
  'min-[640px]:top-[calc(var(--top-t)*var(--k))] min-[640px]:left-(--tx) ' +
  'min-[1100px]:top-[calc(var(--top-d)*var(--u))] min-[1100px]:left-[calc(var(--left-d)*var(--u))] min-[1100px]:ml-0';

type PolaroidPhotoProps = {
  alt: string;
  polaroid: RopePhoto;
};

/**
 * One photo on the rope: the shared polaroid, its frame and tape as shares of its own
 * width, so it scales; its tilt and the tape's angle
 * per layout are picked in globals.css (`.polaroid`), where it also sways from the tape.
 * A photo a layout does not have is `display: none`.
 */
export function PolaroidPhoto({ alt, polaroid }: PolaroidPhotoProps) {
  const { desktop, mobile, tablet } = polaroid;
  const hidden = `${mobile ? '' : 'max-[640px]:hidden'} ${tablet ? '' : 'min-[640px]:max-[1100px]:hidden'}`;

  return (
    <figure
      className={`${FIGURE} ${hidden}`}
      style={
        {
          '--left-d': desktop.left,
          '--tape-d': `${desktop.tape}deg`,
          '--tape-m': `${mobile?.tape ?? 0}deg`,
          '--tape-t': `${tablet?.tape ?? 0}deg`,
          '--tilt-d': `${desktop.tilt}deg`,
          '--tilt-m': `${mobile?.tilt ?? 0}deg`,
          '--tilt-t': `${tablet?.tilt ?? 0}deg`,
          '--top-d': desktop.top,
          '--top-m': 92,
          '--top-t': tablet?.top ?? 0,
          '--tx': `${tablet?.x ?? 50}%`,
        } as CSSProperties
      }
    >
      <Polaroid
        alt={alt}
        cardClassName="px-[4.4%] pt-[4.4%] pb-[17.6%] transition-[scale] duration-300 ease-out min-[640px]:px-[5.6%] min-[640px]:pt-[5.6%] min-[640px]:pb-[21%] motion-safe:group-hover:scale-[1.04]"
        imageClassName="aspect-square h-auto"
        position={polaroid.position}
        sizes="(max-width: 639px) 300px, 250px"
        src={polaroid.src}
        tape={polaroid.tape}
        tapeClassName="polaroid-tape aspect-[26/48] w-[9.6%] min-[640px]:aspect-[30/54] min-[640px]:w-[12%]"
      />
    </figure>
  );
}
