import { useTranslations } from 'next-intl';

import { RAY_FREQUENCIES } from './content';
import type { RayFrequency } from './types';

// Native radios, visually hidden: the label is the segment. Full width on phones, where
// the two segments share ~300px: tighter padding and text, so neither spills out.
const tabClassName =
  'flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 text-[15px] font-bold transition-[background-color,color] duration-[250ms] min-[640px]:flex-none min-[640px]:gap-2.5 min-[640px]:px-6 min-[640px]:text-base ' +
  'has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-brand-blue';

type FrequencyTabsProps = {
  onChange: (frequency: RayFrequency) => void;
  value: RayFrequency;
};

export function FrequencyTabs({ onChange, value }: FrequencyTabsProps) {
  const t = useTranslations('support.becomeRay');

  return (
    <fieldset className="w-full self-start rounded-full bg-white p-[5px] shadow-[0_0_0_1px_var(--color-pill-ring)] min-[640px]:w-auto">
      <legend className="sr-only">{t('frequencyLegend')}</legend>

      <div className="flex gap-1">
        {RAY_FREQUENCIES.map((option) => {
          const isSelected = option === value;

          return (
            <label
              className={`${tabClassName} ${
                isSelected ? 'bg-brand-blue text-white' : 'text-ink-muted hover:text-brand-blue'
              }`}
              key={option}
            >
              <input
                checked={isSelected}
                className="sr-only"
                name="frequency"
                onChange={() => onChange(option)}
                type="radio"
                value={option}
              />

              <svg
                aria-hidden="true"
                className="size-[18px] shrink-0"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M12 20s-7.5-4.6-9.6-9.2C1 7.6 3 4 6.6 4c2.1 0 3.6 1.2 5.4 3.2C13.8 5.2 15.3 4 17.4 4 21 4 23 7.6 21.6 10.8 19.5 15.4 12 20 12 20z" />
              </svg>

              {t(`frequencies.${option}`)}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
