import type { CSSProperties } from 'react';

type AwaitCardProps = {
  text: string;
  /** Its tilt in degrees; phones lean it the same way, but only 0.6°. */
  tilt: number;
  title: string;
};

/** A white card lying a little askew on the table; it straightens and lifts on hover. */
export function AwaitCard({ text, tilt, title }: AwaitCardProps) {
  return (
    <li
      className="flex flex-col gap-3.5 rounded-[28px] bg-white px-[22px] pt-6 pb-[26px] shadow-[0_0_0_1px_var(--color-pill-ring),0_24px_44px_-34px_rgb(27_93_141/0.4)] rotate-(--tilt-m) transition-[rotate,translate] duration-300 ease-out hover:rotate-0 motion-safe:hover:-translate-y-1.5 motion-reduce:hover:rotate-(--tilt-m) min-[640px]:rotate-(--tilt) min-[640px]:px-8 min-[640px]:pt-[30px] min-[640px]:pb-8 min-[640px]:motion-reduce:hover:rotate-(--tilt) min-[1100px]:max-[1279px]:px-[26px] min-[1100px]:max-[1279px]:pt-[26px] min-[1100px]:max-[1279px]:pb-7"
      style={{ '--tilt': `${tilt}deg`, '--tilt-m': `${Math.sign(tilt) * 0.6}deg` } as CSSProperties}
    >
      <h3 className="text-xl leading-[1.25] font-black text-balance text-brand-blue min-[640px]:text-[22px] min-[1100px]:max-[1279px]:text-xl">
        {title}
      </h3>
      <p className="text-[15.5px] leading-[1.7] text-ink min-[640px]:text-[16.5px] min-[1100px]:max-[1279px]:text-[15.5px]">
        {text}
      </p>
    </li>
  );
}
