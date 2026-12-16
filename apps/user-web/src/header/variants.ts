import type { HeaderVariant } from './useHeaderVariant';

/**
 * The header's class names. One look for the whole site — Montserrat, white pills, the
 * brand palette, 1240px wide (1540px from 1800px), the menu collapsing below 900px, the
 * support button from 1150px. Only the frame differs: on the home page the header is
 * transparent and scrolls away with the hero; elsewhere it is fixed and opaque.
 */
const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue';

// Hover lifts a control and grows it a little, a press squeezes it. Not with reduced motion.
const motion =
  'transition-transform duration-200 ease-out motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-105 motion-safe:active:translate-y-0 motion-safe:active:scale-95';

export const FRAME_CLASSES: Record<HeaderVariant, string> = {
  default:
    'site-header fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-canvas/95 font-montserrat backdrop-blur-sm',
  home: 'absolute inset-x-0 top-0 z-50 font-montserrat',
};

export const HEADER_CLASSES = {
  inner:
    'mx-auto flex h-(--site-header-height) max-w-[1240px] min-[1800px]:max-w-[1540px] items-center justify-between gap-6 px-8 py-[18px] max-[600px]:px-4 max-[600px]:py-3.5',
  logoLink: `shrink-0 rounded-sm transition-transform duration-200 ease-out motion-safe:hover:scale-[1.03] motion-safe:active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue`,
  // Phones: the wordmark comes down to about 14px.
  logo: 'h-auto w-[132px] min-[600px]:w-[172px]',
  navSlot: 'hidden min-w-0 flex-1 justify-center min-[900px]:flex',
  navList: 'flex items-center gap-2',
  actionsSlot: 'flex shrink-0 items-center gap-2.5',
  actions: 'flex items-center gap-2.5',
  support: `hidden min-h-11 items-center whitespace-nowrap rounded-full bg-brand-yellow px-[26px] py-3 text-[15px] font-bold text-brand-blue min-[1150px]:flex ${motion} ${focusRing}`,
  language: `flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full border-2 border-brand-blue bg-transparent px-4 text-sm font-bold text-brand-blue ${motion} ${focusRing}`,
  burger: `flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-brand-blue shadow-pill ${motion} ${focusRing} min-[900px]:hidden`,
  /** The mobile menu dialog closes itself past the point where its button disappears. */
  dialogBreakpoint: 'min-[900px]:hidden',
};

/** The current page's item is a navy pill with white text; the others are white pills. */
export function navItemClassName(isActive: boolean) {
  return `inline-flex items-center whitespace-nowrap rounded-full px-[18px] py-[11px] text-sm font-semibold no-underline shadow-pill ${motion} ${focusRing} ${
    isActive ? 'bg-brand-blue text-white' : 'bg-white text-brand-blue'
  }`;
}
