import type { HeaderVariant } from './useHeaderVariant';

/**
 * Class names that differ between the two headers. The home header follows the hero
 * layout: Montserrat, the hero palette, a menu that collapses below 900px, 1240px wide
 * (1540px from 1800px), the support button only from 1150px (below, the hero carries it), no motion.
 * The default header is the site-wide one, unchanged.
 */
type VariantClasses = Record<HeaderVariant, string>;

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2';

export const HEADER_CLASSES = {
  frame: {
    default:
      'site-header fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-canvas/95 backdrop-blur-sm',
    home: 'absolute inset-x-0 top-0 z-50 font-montserrat',
  },
  inner: {
    default: 'flex h-full items-center gap-3 px-5 sm:px-8 lg:gap-4 lg:px-12 xl:px-[100px]',
    home: 'mx-auto flex h-(--home-header-height) max-w-[1240px] min-[1800px]:max-w-[1540px] items-center justify-between gap-6 px-8 py-[18px] max-[600px]:px-4 max-[600px]:py-3.5',
  },
  logoLink: {
    default:
      'group shrink-0 rounded-sm transition-transform duration-200 ease-out hover:scale-[1.03] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700',
    home: 'shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue',
  },
  logo: {
    default:
      'h-auto w-[148px] transition-opacity duration-200 ease-out group-hover:opacity-85 sm:w-[172px]',
    // Phones: the wordmark comes down to about 14px.
    home: 'h-auto w-[132px] min-[600px]:w-[172px]',
  },
  navSlot: {
    default: 'hidden min-w-0 flex-1 justify-center lg:flex',
    home: 'hidden min-w-0 flex-1 justify-center min-[900px]:flex',
  },
  navList: {
    default: 'flex items-center gap-1 xl:gap-2',
    home: 'flex items-center gap-2',
  },
  actionsSlot: {
    default: 'ml-auto flex shrink-0 items-center gap-3 lg:ml-0',
    home: 'flex shrink-0 items-center gap-2.5',
  },
  actions: {
    default: 'hidden items-center gap-2 lg:flex xl:gap-3',
    home: 'flex items-center gap-2.5',
  },
  support: {
    default: `flex h-11 items-center whitespace-nowrap rounded-full bg-amber-400 px-6 text-sm font-bold text-white xl:h-12 xl:px-8 shadow-sm transition-[background-color,box-shadow,transform] duration-200 ease-out hover:scale-105 hover:bg-amber-500 hover:shadow-md hover:shadow-amber-400/30 active:scale-95 ${focusRing} focus-visible:outline-amber-600`,
    home: `hidden min-h-11 items-center whitespace-nowrap rounded-full bg-brand-yellow px-[26px] py-3 text-[15px] font-bold text-brand-blue min-[1150px]:flex ${focusRing} focus-visible:outline-brand-blue`,
  },
  language: {
    default: `flex h-11 w-[68px] shrink-0 items-center justify-center gap-1.5 rounded-full border-2 border-sky-800 xl:h-12 xl:w-20 text-sm font-bold text-sky-800 transition-all duration-200 ease-out hover:scale-105 hover:bg-sky-50 active:scale-95 ${focusRing} focus-visible:outline-sky-700`,
    home: `flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full border-2 border-brand-blue bg-transparent px-4 text-sm font-bold text-brand-blue ${focusRing} focus-visible:outline-brand-blue`,
  },
  burger: {
    default: `-mr-2 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-brand-navy transition-colors duration-200 ease-out hover:bg-sky-100 ${focusRing} focus-visible:outline-sky-700 lg:hidden`,
    home: `flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-brand-blue shadow-pill ${focusRing} focus-visible:outline-brand-blue min-[900px]:hidden`,
  },
  /** The mobile menu dialog closes itself past the point where its button disappears. */
  dialogBreakpoint: {
    default: 'lg:hidden',
    home: 'min-[900px]:hidden',
  },
} satisfies Record<string, VariantClasses>;

export function navItemClassName(variant: HeaderVariant, isActive: boolean) {
  if (variant === 'home') {
    return `inline-flex items-center whitespace-nowrap rounded-full px-[18px] py-[11px] text-sm font-semibold text-brand-blue no-underline shadow-pill ${focusRing} focus-visible:outline-brand-blue ${
      isActive ? 'bg-brand-sky-wash' : 'bg-white'
    }`;
  }

  return `inline-flex items-center whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-semibold xl:px-5 xl:py-2.5 xl:text-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-105 active:translate-y-0 active:scale-95 ${focusRing} focus-visible:outline-sky-700 ${
    isActive
      ? 'bg-sky-800 text-white shadow-sm shadow-sky-800/30'
      : 'bg-sky-100 text-sky-800 hover:bg-sky-200'
  }`;
}
