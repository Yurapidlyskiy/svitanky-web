'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { DONATION_LIMITS } from '@/shared/config/support';
import { isAllowedAmount, parseWholeAmount } from '@/shared/payments/donation/amount';
import { errorClassName } from '@/shared/payments/donation/styles';

import { AmountOptions } from './AmountOptions';
import { CustomAmountField } from './CustomAmountField';
import { DetailsStep } from './DetailsStep';
import { FrequencyTabs } from './FrequencyTabs';
import { RayCta } from './RayCta';
import { TrustBadges } from './TrustBadges';

import { DEFAULT_AMOUNT, DEFAULT_FREQUENCY } from './content';
import type { RayAmount, RayFrequency } from './types';

const CARD =
  'mx-auto flex w-[720px] max-w-full flex-col gap-6 rounded-3xl bg-canvas px-5 pt-7 pb-6 shadow-[0_0_0_1px_var(--color-pill-ring),0_40px_80px_-40px_rgb(27_93_141/0.45)] ' +
  'min-[640px]:rounded-[32px] min-[640px]:px-8 min-[640px]:pt-10 min-[640px]:pb-8 lg:px-12 lg:pt-12 lg:pb-10';

/** The donation card: pick how often and how much, then (DetailsStep) who is giving. */
export function BecomeRayCard() {
  const t = useTranslations('support.becomeRay');
  const tPayments = useTranslations('payments');
  const [frequency, setFrequency] = useState<RayFrequency>(DEFAULT_FREQUENCY);
  const [amount, setAmount] = useState<RayAmount>(DEFAULT_AMOUNT);
  const [customAmount, setCustomAmount] = useState('');
  const [step, setStep] = useState<'choose' | 'details'>('choose');
  const [hasTriedToContinue, setHasTriedToContinue] = useState(false);

  const donationAmount = amount === 'custom' ? parseWholeAmount(customAmount) : amount;
  const showAmountError = hasTriedToContinue && !isAllowedAmount(donationAmount);

  return (
    <div aria-labelledby="become-ray-title" className={CARD} id="become-ray-form" role="region">
      <div className="flex flex-col gap-3">
        <p className="text-sm font-extrabold tracking-[0.04em] text-brand-gold">
          {t(`eyebrow.${frequency}`)}
        </p>

        <h2
          className="text-[clamp(24px,2.6vw,30px)] leading-[1.15] font-extrabold tracking-[0.3px] text-brand-blue"
          id="become-ray-title"
        >
          {t('title')}
        </h2>

        <div className="text-base leading-[1.65] text-ink-muted min-[640px]:text-[17px]">
          <p>{t('p1')}</p>
          <p>{t('p2')}</p>
        </div>
      </div>

      {step === 'details' && isAllowedAmount(donationAmount) ? (
        <DetailsStep
          amount={donationAmount}
          frequency={frequency}
          onChange={() => setStep('choose')}
        />
      ) : (
        <>
          <FrequencyTabs onChange={setFrequency} value={frequency} />

          <AmountOptions frequency={frequency} onChange={setAmount} value={amount} />

          {amount === 'custom' ? (
            <CustomAmountField
              label={t('customAmountLabel')}
              onChange={setCustomAmount}
              placeholder={t('customAmountPlaceholder')}
              showError={showAmountError}
              unit={t(`units.${frequency}`)}
              value={customAmount}
            />
          ) : null}

          <div aria-live="polite">
            {showAmountError ? (
              <p className={errorClassName} id="ray-customAmount-error">
                {tPayments('errors.invalidAmount', DONATION_LIMITS)}
              </p>
            ) : null}
          </div>

          <RayCta
            label={t(`cta.${frequency}`)}
            onClick={() => {
              if (isAllowedAmount(donationAmount)) {
                setStep('details');
              } else {
                setHasTriedToContinue(true);
              }
            }}
            type="button"
          />
        </>
      )}

      <TrustBadges />
    </div>
  );
}
