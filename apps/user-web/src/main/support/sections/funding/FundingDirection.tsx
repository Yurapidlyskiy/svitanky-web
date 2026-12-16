import Image from 'next/image';

import { FundingIcon } from './FundingIcon';
import type { FundingAccent, FundingItem } from './types';

const BADGE: Record<FundingAccent, string> = {
  amber: 'bg-brand-yellow text-brand-blue',
  navy: 'bg-brand-blue text-white',
  sky: 'bg-brand-sky-soft text-brand-blue',
};

// On wide screens the circles stand on the arc: each one's drop follows its position in
// the row, not the direction, so the curve holds for any order.
const ON_ARC =
  'min-[1100px]:nth-1:mt-10 min-[1100px]:nth-3:-mt-4 min-[1100px]:nth-5:mt-10 ' +
  // Phones: two columns; an odd last item sits centred on its own row.
  'max-[639px]:last:odd:col-span-full max-[639px]:last:odd:justify-self-center';

type FundingDirectionProps = {
  item: FundingItem;
};

/** One direction: a round photo (or a soft gradient) with its icon badge, title, text. */
export function FundingDirection({ item }: FundingDirectionProps) {
  return (
    <li
      className={`relative flex flex-col items-center gap-3.5 text-center min-[640px]:max-[1099px]:w-[200px] ${ON_ARC}`}
    >
      <div className="circle-wiggle relative size-[140px] rounded-full border-6 border-canvas shadow-[0_24px_44px_-28px_rgb(27_93_141/0.65)] min-[640px]:size-[180px] min-[640px]:border-8 min-[1100px]:size-[196px]">
        {item.image ? (
          // The title names the direction, so the photo is decorative.
          <Image alt="" className="rounded-full object-cover" fill sizes="200px" src={item.image} />
        ) : (
          <div
            aria-hidden="true"
            className="flex size-full items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--color-brand-sky-wash)_0%,var(--color-brand-yellow-wash)_100%)] text-[#a9c4d8]"
          >
            <FundingIcon className="size-[54px]" name={item.icon} strokeWidth={1.4} />
          </div>
        )}

        <span
          className={`absolute -right-0.5 bottom-0.5 flex size-10 items-center justify-center rounded-full shadow-[0_0_0_5px_var(--color-canvas)] min-[640px]:-right-1 min-[640px]:bottom-1 min-[640px]:size-[50px] ${BADGE[item.accent]}`}
        >
          <FundingIcon
            className="size-[18px] min-[640px]:size-[22px]"
            name={item.icon}
            strokeWidth={1.8}
          />
        </span>
      </div>

      <h3 className="mt-1.5 text-[17px] font-black text-brand-blue min-[640px]:text-xl">
        {item.title}
      </h3>
      <p className="max-w-[220px] text-sm leading-[1.55] text-ink-muted min-[640px]:text-[15px]">
        {item.description}
      </p>
    </li>
  );
}
