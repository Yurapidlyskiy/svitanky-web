import Image from 'next/image';

import type { JourneySide } from './types';

type JourneyPhotoProps = {
  alt: string;
  /** The card's side; the photo tilts away from the rail on the opposite one. */
  side: JourneySide;
  src: string;
};

const TILT = { left: 'md:rotate-[1.5deg]', right: 'md:-rotate-[1.5deg]' } as const;

/** A photo from that year, in the space opposite the card. */
export function JourneyPhoto({ alt, side, src }: JourneyPhotoProps) {
  return (
    <div
      className={`relative aspect-[4/3] overflow-hidden rounded-[28px] border-4 border-white shadow-lift md:mt-6 ${TILT[side]}`}
    >
      <Image
        alt={alt}
        className="object-cover"
        fill
        sizes="(min-width: 768px) 40vw, 85vw"
        src={src}
      />
    </div>
  );
}
