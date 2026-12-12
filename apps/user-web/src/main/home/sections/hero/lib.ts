/** How long the press animation plays before the support link navigates. */
export const PRESS_DELAY_MS = 350;

type ClickLike = {
  altKey: boolean;
  button: number;
  ctrlKey: boolean;
  metaKey: boolean;
  shiftKey: boolean;
};

/**
 * Whether a click on the support link plays the press animation and navigates after it.
 * A modified or non-primary click is left to the browser (new tab, new window, download),
 * and so is any click when the visitor asked for reduced motion.
 */
export function shouldAnimateClick(click: ClickLike, reducedMotion: boolean) {
  if (reducedMotion || click.button !== 0) return false;

  return !(click.metaKey || click.ctrlKey || click.shiftKey || click.altKey);
}
