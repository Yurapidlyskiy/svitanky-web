import { BecomeRayCard } from './BecomeRayCard';

/**
 * The donation card, pulled up by `--overlap` (SupportPage) so it sits on the hero's arc:
 * half on the hero, half on the cream ground. Above the arc in the stacking order.
 */
export function BecomeRaySection() {
  return (
    <section
      className="relative z-3 -mt-(--overlap) px-4 pb-20 min-[640px]:px-8 min-[640px]:pb-[120px]"
      id="become-ray"
    >
      <BecomeRayCard />
    </section>
  );
}
