type GalleryArrowButtonProps = {
  direction: 'prev' | 'next';
  label: string;
  onClick: () => void;
};

/** Round arrow sitting on the centre card's edge, half over the neighbouring card. */
export function GalleryArrowButton({ direction, label, onClick }: GalleryArrowButtonProps) {
  const isPrev = direction === 'prev';

  return (
    <button
      aria-label={label}
      className={`pointer-events-auto absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-brand-navy text-white shadow-lg shadow-brand-navy/25 transition-[background-color,transform] duration-200 ease-out hover:bg-brand-amber hover:text-brand-navy active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-navy sm:size-14 ${
        isPrev ? 'left-0 -translate-x-1/2' : 'right-0 translate-x-1/2'
      }`}
      onClick={onClick}
      type="button"
    >
      <svg
        aria-hidden="true"
        className="size-5 sm:size-6"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path d={isPrev ? 'M19 12H5M11 6l-6 6 6 6' : 'M5 12h14M13 6l6 6-6 6'} />
      </svg>
    </button>
  );
}
