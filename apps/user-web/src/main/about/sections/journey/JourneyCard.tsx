import type { JourneyMilestone } from './types';

type JourneyCardProps = {
  milestone: JourneyMilestone;
};

/** The milestone card: the year, the short summary, then the story behind the year. */
export function JourneyCard({ milestone }: JourneyCardProps) {
  const { isCurrent, story, summary, year } = milestone;

  return (
    <article
      className={`flex flex-col gap-3 overflow-hidden rounded-xl border p-6 md:p-8 ${
        isCurrent
          ? 'border-brand-navy bg-brand-navy text-white shadow-lift'
          : 'border-[#e7eaee] bg-white text-slate-700'
      }`}
    >
      <h3
        className={`font-heading text-xl font-extrabold leading-snug md:text-2xl ${
          isCurrent ? 'text-white' : 'text-brand-navy'
        }`}
      >
        {year}
      </h3>

      <div className="space-y-3 text-[0.95rem] leading-relaxed">
        <p className={isCurrent ? 'text-white/85' : 'text-gray-600'}>{summary}</p>

        {story.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
