import { useTranslations } from 'next-intl';

import { PRESET_AMOUNTS } from '@/shared/config/support';

import type { RayAmount, RayFrequency } from './types';

// Native radios, visually hidden: the label is the tile.
const optionClassName =
  'flex min-h-[76px] cursor-pointer flex-col items-center justify-center gap-1 rounded-[18px] px-2 text-center transition-[box-shadow,background-color] duration-200 min-[640px]:min-h-[92px] ' +
  'has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-brand-blue';

const selectedClassName = 'bg-brand-yellow-wash shadow-[0_0_0_2.5px_var(--color-brand-yellow)]';
const idleClassName =
  'bg-white shadow-[0_0_0_1.5px_var(--color-pill-shadow)] hover:shadow-[0_0_0_1.5px_var(--color-brand-sky-soft)]';

const textTone = (isSelected: boolean) => (isSelected ? 'text-brand-gold' : 'text-brand-blue');

type AmountOptionsProps = {
  frequency: RayFrequency;
  onChange: (amount: RayAmount) => void;
  value: RayAmount;
};

/** Five on a row, three on tablets, two on phones — there "Other amount" takes a row. */
export function AmountOptions({ frequency, onChange, value }: AmountOptionsProps) {
  const t = useTranslations('support.becomeRay');
  const isCustom = value === 'custom';

  return (
    <fieldset>
      <legend className="sr-only">{t('amountLegend')}</legend>

      <div className="grid grid-cols-2 gap-3 min-[640px]:grid-cols-3 lg:grid-cols-5">
        {PRESET_AMOUNTS.map((amount) => {
          const isSelected = amount === value;

          return (
            <label
              className={`${optionClassName} ${isSelected ? selectedClassName : idleClassName}`}
              key={amount}
            >
              <input
                checked={isSelected}
                className="sr-only"
                name="amount"
                onChange={() => onChange(amount)}
                type="radio"
                value={amount}
              />

              <span
                className={`text-[22px] leading-none font-extrabold min-[640px]:text-[26px] ${textTone(isSelected)}`}
              >
                {amount}
              </span>
              <span className="text-[13px] font-semibold text-ink-muted">
                {t(`units.${frequency}`)}
              </span>
            </label>
          );
        })}

        <label
          className={`${optionClassName} col-span-2 min-[640px]:col-span-1 ${
            isCustom ? selectedClassName : idleClassName
          }`}
        >
          <input
            checked={isCustom}
            className="sr-only"
            name="amount"
            onChange={() => onChange('custom')}
            type="radio"
            value="custom"
          />

          <span className={`text-[17px] leading-[1.25] font-bold ${textTone(isCustom)}`}>
            {t.rich('customAmount', {
              line: (chunks) => <span className="block">{chunks}</span>,
            })}
          </span>
        </label>
      </div>
    </fieldset>
  );
}
