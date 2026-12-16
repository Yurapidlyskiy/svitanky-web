'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { DONATION_LIMITS } from '@/shared/config/support';
import { DonorFields } from '@/shared/payments/donation/DonorFields';
import { errorClassName } from '@/shared/payments/donation/styles';
import { useDonationCheckout } from '@/shared/payments/donation/useDonationCheckout';
import { TurnstileWidget } from '@/shared/payments/turnstile/TurnstileWidget';
import { billingDay } from '@/shared/payments/schedule';

import { RayCta } from './RayCta';
import type { RayFrequency } from './types';

type DetailsStepProps = {
  /** A whole-hryvnia amount that already passed the limits. */
  amount: number;
  frequency: RayFrequency;
  /** Back to the amount and frequency choice. */
  onChange: () => void;
};

/** Second step of the "Become a Ray" card: who is giving, then WayForPay's payment page. */
export function DetailsStep({ amount, frequency, onChange }: DetailsStepProps) {
  const t = useTranslations('support.becomeRay');
  const tPayments = useTranslations('payments');
  const { error, fieldErrors, isPending, submit, verificationKey } = useDonationCheckout();
  // Computed once, when the donor reaches this step, so the day cannot change under them.
  const [chargeDay] = useState(() => billingDay(new Date()));
  const [hasConsent, setHasConsent] = useState(false);
  const amountError = fieldErrors?.amount ?? fieldErrors?.frequency;

  return (
    <form
      className="flex flex-col gap-6"
      // Before the page hydrates a submit is a plain browser submit: POST keeps the donor's
      // name, phone and email out of the address bar, history and analytics.
      method="post"
      onSubmit={(event) => {
        event.preventDefault();
        submit(new FormData(event.currentTarget));
      }}
    >
      <input name="amount" type="hidden" value={amount} />
      <input name="frequency" type="hidden" value={frequency} />

      <div className="flex flex-col gap-2 rounded-[18px] bg-brand-yellow-wash px-5 py-4 shadow-[0_0_0_2.5px_var(--color-brand-yellow)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-lg font-extrabold text-brand-blue sm:text-xl">
            {t(frequency === 'monthly' ? 'checkout.summary.monthly' : 'checkout.summary.oneTime', {
              amount,
            })}
          </p>
          <button
            className="cursor-pointer text-sm font-bold text-brand-blue underline decoration-brand-sky underline-offset-2 hover:decoration-brand-blue focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand-blue"
            onClick={onChange}
            type="button"
          >
            {t('checkout.change')}
          </button>
        </div>
        {frequency === 'monthly' ? (
          <p className="text-sm text-ink-muted">{t('checkout.monthlyNote', { day: chargeDay })}</p>
        ) : null}
      </div>

      <DonorFields errors={fieldErrors} idPrefix="ray" onConsentChange={setHasConsent} />

      <TurnstileWidget key={verificationKey} />

      <div aria-live="polite" className="flex flex-col gap-1">
        {amountError ? (
          <p className={errorClassName}>{tPayments(`errors.${amountError}`, DONATION_LIMITS)}</p>
        ) : null}
        {error ? <p className={errorClassName}>{tPayments(`errors.${error}`)}</p> : null}
      </div>

      <RayCta
        disabled={isPending || !hasConsent}
        label={isPending ? tPayments('form.submitting') : t('checkout.submit')}
        type="submit"
      />

      <p className="text-sm leading-snug text-ink-muted">{tPayments('form.secureNote')}</p>
    </form>
  );
}
