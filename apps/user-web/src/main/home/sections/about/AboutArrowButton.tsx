type AboutArrowButtonProps = {
  direction: 'prev' | 'next';
  label: string;
  onClick: () => void;
};

export function AboutArrowButton({ direction, label, onClick }: AboutArrowButtonProps) {
  const isPrev = direction === 'prev';

  return (
    <button
      aria-label={label}
      className="shrink-0 text-amber-400 transition-[color,transform] duration-200 ease-out hover:text-amber-500 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
      onClick={onClick}
      type="button"
    >
      <svg aria-hidden="true" className="h-8 w-6 sm:h-11 sm:w-8" viewBox="0 0 44 60">
        <path
          d={isPrev ? 'M36 6 6 30 36 54Z' : 'M8 6 38 30 8 54Z'}
          fill="currentColor"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="10"
        />
      </svg>
    </button>
  );
}
