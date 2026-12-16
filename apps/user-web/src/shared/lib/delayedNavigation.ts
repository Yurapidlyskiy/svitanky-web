/** How long a link's press animation plays before it navigates (`SunriseLink`). */
export const PRESS_DELAY_MS = 350;

type ClickLike = {
  altKey: boolean;
  button: number;
  ctrlKey: boolean;
  metaKey: boolean;
  shiftKey: boolean;
};

/**
 * Whether a click on the link plays the press animation and navigates after it.
 * A modified or non-primary click is left to the browser (new tab, new window, download),
 * and so is any click when the visitor asked for reduced motion.
 */
export function shouldAnimateClick(click: ClickLike, reducedMotion: boolean) {
  if (reducedMotion || click.button !== 0) return false;

  return !(click.metaKey || click.ctrlKey || click.shiftKey || click.altKey);
}

/**
 * The element id an in-page link points to (`#story` → `story`), or null for a link to
 * another page. Such a link scrolls after its press animation instead of navigating.
 */
export function inPageTarget(href: string) {
  return href.startsWith('#') && href.length > 1 ? decodeURIComponent(href.slice(1)) : null;
}
