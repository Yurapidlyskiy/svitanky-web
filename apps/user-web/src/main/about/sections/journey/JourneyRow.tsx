type JourneyRowProps = {
  description: string;
  isCurrent: boolean;
  /** Which side of the centre rail the card sits on from `md` up. Below `md` it is always right. */
  side: 'left' | 'right';
  title: string;
  year: string;
};

// The dot's colour is driven by `useTimelineDots` through `--dot-fill` (0 → idle, 1 → accent).
const DOT_STYLE = {
  backgroundColor:
    'color-mix(in srgb, var(--color-brand-amber-strong) calc(var(--dot-fill, 0) * 100%), #dde8e9)',
} as const;

/** One milestone: the dot on the rail and the card beside it. */
export function JourneyRow({ description, isCurrent, side, title, year }: JourneyRowProps) {
  return (
    <li className="grid grid-cols-[max-content_1fr] gap-4 md:grid-cols-[1fr_max-content_1fr] md:gap-8 lg:gap-12">
      <div className="relative z-10 flex w-8 justify-center md:col-start-2 md:row-start-1">
        <span
          aria-hidden="true"
          className="mt-9 size-[0.9375rem] rounded-full shadow-[0_0_0_8px_var(--color-canvas)] transition-[background-color] duration-200 ease-out md:mt-12"
          data-timeline-dot=""
          style={DOT_STYLE}
        />
      </div>

      <article
        className={`relative z-20 flex flex-col gap-1.5 overflow-hidden rounded-xl border p-6 md:row-start-1 md:p-8 ${
          side === 'left' ? 'md:col-start-1' : 'md:col-start-3'
        } ${
          isCurrent
            ? 'border-brand-navy bg-brand-navy text-white shadow-[0_2px_5px_rgb(0_0_0/0.2)]'
            : 'border-[#e7eaee] bg-white text-gray-800'
        }`}
      >
        <header className="flex flex-col gap-1 lg:flex-row lg:items-baseline lg:gap-4">
          <p
            className={`font-heading text-lg font-extrabold leading-snug md:text-xl ${
              isCurrent ? 'text-white' : 'text-brand-navy'
            }`}
          >
            {year}
          </p>
          <h3 className="text-base leading-tight lg:text-xl">{title}</h3>
        </header>

        <p className={`text-sm leading-relaxed ${isCurrent ? 'text-white' : 'text-gray-600'}`}>
          {description}
        </p>
      </article>
    </li>
  );
}
