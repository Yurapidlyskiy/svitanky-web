import type { JourneyMilestone } from './types';

type JourneyCardProps = {
  milestone: JourneyMilestone;
};

/** The milestone card: year + title, the short summary, then the story behind the year. */
export function JourneyCard({ milestone }: JourneyCardProps) {
  const { isCurrent, story, summary, title, year } = milestone;

  return (
    <article
      className={`flex flex-col gap-3 overflow-hidden rounded-xl border p-6 md:p-8 ${
        isCurrent
          ? 'border-brand-navy bg-brand-navy text-white shadow-lift'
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
        <h3 className="text-base font-semibold leading-tight lg:text-xl">{title}</h3>
      </header>

      <p className={`text-sm leading-relaxed ${isCurrent ? 'text-white/85' : 'text-gray-600'}`}>
        {summary}
      </p>

      {story.length > 0 ? (
        <div
          className={`mt-2 space-y-3 border-t pt-5 text-[0.95rem] leading-relaxed ${
            isCurrent ? 'border-white/15 text-white' : 'border-[#e7eaee] text-slate-700'
          }`}
        >
          {story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      ) : null}
    </article>
  );
}
