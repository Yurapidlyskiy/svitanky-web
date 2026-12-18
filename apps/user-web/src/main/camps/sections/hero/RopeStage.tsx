import { useTranslations } from 'next-intl';

import { POLAROIDS } from './content';
import { PolaroidPhoto } from './PolaroidPhoto';

// Three stages, each as tall as its lowest polaroid plus ~20px, all scaling with the
// screen: phones 390 × 420 (`--k`, capped so the photo stops at 300px), tablets 768 × 380
// (`--k`), desktop 1440 × 590 in the hero's `--u`, pulled 150u up under the title.
const STAGE =
  'relative mt-5 h-[calc(420*var(--k))] w-full [--k:min(100vw/390,1.103px)] [--pw:calc(272*var(--k))] ' +
  'min-[640px]:mt-7 min-[640px]:h-[calc(380*var(--k))] min-[640px]:[--k:calc(100vw/768)] min-[640px]:[--pw:calc(196*var(--k))] ' +
  'min-[1100px]:mx-auto min-[1100px]:-mt-[calc(150*var(--u))] min-[1100px]:h-[calc(590*var(--u))] min-[1100px]:w-[calc(1440*var(--u))] min-[1100px]:[--pw:calc(250*var(--u))]';

type RopeProps = { className: string; d: string; viewBox: string };

/** A sagging rope: `M-40 ye Q W/2 (2·ym − ye) W+40 ye`, stretched over the stage. */
function Rope({ className, d, viewBox }: RopeProps) {
  return (
    <svg
      aria-hidden="true"
      className={`absolute inset-0 size-full ${className}`}
      preserveAspectRatio="none"
      viewBox={viewBox}
    >
      <path
        d={d}
        fill="none"
        stroke="#fff"
        strokeLinecap="round"
        strokeWidth="2.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** The rope across the screen and the camp polaroids hanging on it: 1, 3 or 4. */
export function RopeStage() {
  const t = useTranslations('camps.hero.photos');

  return (
    <div className={STAGE}>
      {/* Phones: edges at 56, lowest 92. Tablets: 70 / 128. */}
      <Rope className="min-[640px]:hidden" d="M-40 56 Q195 128 430 56" viewBox="0 0 390 420" />
      <Rope
        className="hidden min-[640px]:block min-[1100px]:hidden"
        d="M-40 70 Q384 186 808 70"
        viewBox="0 0 768 380"
      />
      {/* Desktop: 210 / 272 on the 1440 stage; the same parabola runs on 1000px past each
          edge, so it spans any screen the stage is narrower than. */}
      <svg
        aria-hidden="true"
        className="absolute top-[calc(-60*var(--u))] left-[calc(-1000*var(--u))] hidden h-[calc(660*var(--u))] w-[calc(3440*var(--u))] min-[1100px]:block"
        viewBox="-1000 -60 3440 660"
      >
        <path
          d="M-1000 -45 Q720 589 2440 -45"
          fill="none"
          stroke="#fff"
          strokeLinecap="round"
          strokeWidth="2.5"
        />
      </svg>

      {POLAROIDS.map((polaroid) => (
        <PolaroidPhoto alt={t(polaroid.id)} key={polaroid.id} polaroid={polaroid} />
      ))}
    </div>
  );
}
