type ValueCardProps = {
  /** The mission and the vision: pale blue instead of white, otherwise identical. */
  accent: boolean;
  /** The card's `grid-area` in the section's grid. */
  area: string;
  text: string;
  title: string;
};

const GROUND = {
  accent: 'bg-brand-sky-wash shadow-card-accent',
  plain: 'bg-white shadow-card',
};

export function ValueCard({ accent, area, text, title }: ValueCardProps) {
  return (
    <article
      className={`flex flex-col gap-3 rounded-[24px] px-[22px] py-6 min-[600px]:px-7 min-[600px]:py-[30px] ${
        accent ? GROUND.accent : GROUND.plain
      }`}
      style={{ gridArea: area }}
    >
      <h3 className="text-[21px] font-extrabold text-brand-blue">{title}</h3>
      <p className="text-[15px] leading-[1.65] text-ink-muted">{text}</p>
    </article>
  );
}
