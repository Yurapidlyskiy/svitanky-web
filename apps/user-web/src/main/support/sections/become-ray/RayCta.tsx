import type { ComponentProps } from 'react';

const CTA =
  'flex min-h-[60px] w-full items-center justify-center gap-3.5 rounded-full bg-brand-yellow px-6 text-lg font-extrabold text-brand-blue shadow-[0_14px_28px_-16px_rgb(230_160_30/0.95)] transition-[background-color,opacity] duration-200 ' +
  'enabled:cursor-pointer enabled:hover:bg-[#ffb82e] disabled:cursor-not-allowed disabled:opacity-60 ' +
  'focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand-blue';

type RayCtaProps = Omit<ComponentProps<'button'>, 'children' | 'className'> & {
  label: string;
};

/**
 * The card's yellow call to action: the label, then a white circle with an arrow. Only the
 * look — what it does (`onClick`, `type`, `disabled`) comes from the caller.
 */
export function RayCta({ label, ...props }: RayCtaProps) {
  return (
    <button className={CTA} {...props}>
      <span>{label}</span>
      <span
        aria-hidden="true"
        className="cta-ic flex size-9 flex-none items-center justify-center rounded-full bg-white"
      >
        <svg
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.9"
          viewBox="0 0 14 14"
        >
          <path d="M3 7h8M7.5 3.5 11 7l-3.5 3.5" />
        </svg>
      </span>
    </button>
  );
}
