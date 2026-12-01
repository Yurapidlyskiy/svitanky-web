import { useTranslations } from 'next-intl';

/** Where it all began: the origins story, its key phrases picked out in navy. */
export function OriginsCard() {
  const t = useTranslations('about.prologue');

  return (
    <article className="rounded-[28px] bg-brand-sky-mist p-7 sm:p-10 lg:px-16 lg:py-14">
      <p className="text-lg leading-relaxed text-slate-700 sm:text-xl sm:leading-relaxed">
        {t.rich('origins', {
          hl: (chunks) => <strong className="font-semibold text-brand-navy">{chunks}</strong>,
        })}
      </p>
    </article>
  );
}
