import { cn } from '@project/common-ui';

type HorizonProps = {
  className?: string;
};

/**
 * The cream arc — the "horizon" a page's content rises on over its hero. It fills its
 * positioned parent: a curve `--arc-h` tall at the top, flat below it. Wider than the
 * screen and cropped by its own box, flatter on phones. No shadow, no glow.
 */
export function Horizon({ className }: HorizonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-x-clip', className)}
    >
      <div className="absolute top-0 left-[-20%] h-full w-[140%] rounded-[50%_50%_0_0/var(--arc-h)_var(--arc-h)_0_0] bg-canvas max-[599px]:left-[-40%] max-[599px]:w-[180%]" />
    </div>
  );
}
