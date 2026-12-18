import { useTranslations } from 'next-intl';
import type { CSSProperties } from 'react';

import { Polaroid } from '@/shared/ui';

import { COLLAGE_PHOTOS } from './content';

// Every size is `--k` design px: 1 from 1280, 0.85 at 1100–1279, 0.9 on tablets; on
// phones the 340 × 380 collage shrinks to the screen (20px gutters) below 380px.
const BOX =
  'relative mx-auto h-[calc(380*var(--k))] w-[calc(340*var(--k))] [--k:min(1px,(100vw-40px)/340)] ' +
  'min-[640px]:h-[calc(500*var(--k))] min-[640px]:w-[calc(480*var(--k))] min-[640px]:[--k:0.9px] ' +
  'min-[1100px]:mx-0 min-[1100px]:[--k:0.85px] min-[1280px]:[--k:1px]';

// Placed by its spot (`--l/t/w/h`, phones `-m`); it straightens and lifts on hover.
const FIGURE =
  'absolute m-0 top-[calc(var(--t-m)*var(--k))] left-[calc(var(--l-m)*var(--k))] w-[calc(var(--w-m)*var(--k))] rotate-(--tilt) ' +
  'min-[640px]:top-[calc(var(--t)*var(--k))] min-[640px]:left-[calc(var(--l)*var(--k))] min-[640px]:w-[calc(var(--w)*var(--k))] ' +
  'transition-[rotate,translate] duration-300 ease-out hover:rotate-0 motion-safe:hover:-translate-y-1.5 motion-reduce:hover:rotate-(--tilt)';

/** Three camp polaroids, laid one over another on tape; two on phones. */
export function AwaitsCollage() {
  const t = useTranslations('camps.awaits.photos');

  return (
    <div className={BOX}>
      {COLLAGE_PHOTOS.map(({ desktop, id, mobile, position, src, tape, tapeAngle, tilt }) => (
        <figure
          className={`${FIGURE} ${mobile ? '' : 'max-[640px]:hidden'}`}
          key={id}
          style={
            {
              '--h': desktop.height,
              '--h-m': mobile?.height ?? 0,
              '--l': desktop.left,
              '--l-m': mobile?.left ?? 0,
              '--t': desktop.top,
              '--t-m': mobile?.top ?? 0,
              '--tilt': `${tilt}deg`,
              '--w': desktop.width,
              '--w-m': mobile?.width ?? 0,
            } as CSSProperties
          }
        >
          <Polaroid
            alt={t(id)}
            cardClassName="px-[calc(14*var(--k))] pt-[calc(14*var(--k))] pb-[calc(48*var(--k))] shadow-[0_30px_44px_-26px_rgb(14_42_68/0.4),0_2px_4px_rgb(14_42_68/0.08)]"
            imageClassName="h-[calc(var(--h-m)*var(--k))] min-[640px]:h-[calc(var(--h)*var(--k))]"
            position={position}
            sizes="(max-width: 640px) 220px, 290px"
            src={src}
            tape={tape}
            tapeAngle={tapeAngle}
            tapeClassName="h-[calc(50*var(--k))] w-[calc(28*var(--k))]"
          />
        </figure>
      ))}
    </div>
  );
}
