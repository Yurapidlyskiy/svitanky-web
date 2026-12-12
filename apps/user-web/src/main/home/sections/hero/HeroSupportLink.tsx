import { ROUTES } from '@/shared/config/routes';
import { Link } from '@/shared/i18n/navigation';

export function HeroSupportLink({ label }: { label: string }) {
  return (
    <Link
      className="mt-1.5 inline-flex items-center gap-3 rounded-full bg-white py-2 pr-2 pl-[22px] text-[15px] font-bold text-brand-blue shadow-pill-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
      href={ROUTES.support}
    >
      {label}
      <span
        aria-hidden="true"
        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-yellow"
      >
        <svg
          className="size-3.5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.5"
          viewBox="0 0 24 24"
        >
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}
