import { DONATION_LIMITS } from '@/shared/config/support';

type CustomAmountFieldProps = {
  label: string;
  onChange: (value: string) => void;
  placeholder: string;
  showError: boolean;
  unit: string;
  value: string;
};

const FIELD =
  'flex min-h-14 items-center gap-2.5 rounded-2xl bg-white px-5 shadow-[0_0_0_1.5px_var(--color-brand-yellow)] has-aria-[invalid=true]:shadow-[0_0_0_1.5px_var(--color-red-500)] ' +
  'has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-brand-blue';

// No spinner arrows: the field is typed into.
const INPUT =
  'min-w-0 flex-1 border-0 bg-transparent text-xl font-bold text-brand-blue outline-none placeholder:text-base placeholder:font-medium placeholder:text-slate-400 ' +
  '[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none';

/** The donor's own amount, shown when "Other amount" is chosen: caption, input, unit. */
export function CustomAmountField({
  label,
  onChange,
  placeholder,
  showError,
  unit,
  value,
}: CustomAmountFieldProps) {
  return (
    <label className={FIELD} htmlFor="ray-customAmount">
      <span className="text-[15px] font-semibold text-ink-muted">{label}</span>
      <input
        aria-describedby={showError ? 'ray-customAmount-error' : undefined}
        aria-invalid={showError ? true : undefined}
        className={INPUT}
        id="ray-customAmount"
        inputMode="numeric"
        max={DONATION_LIMITS.max}
        min={DONATION_LIMITS.min}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        step={1}
        type="number"
        value={value}
      />
      <span aria-hidden="true" className="text-[15px] font-semibold text-ink-muted">
        {unit}
      </span>
    </label>
  );
}
