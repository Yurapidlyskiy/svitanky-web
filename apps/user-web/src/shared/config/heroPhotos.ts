/**
 * One `sizes` for every hero photo — the home collage and strips, the about composition.
 * The browser picks a srcset entry from `sizes` and the pixel ratio, not from the rendered
 * box, so the same photo resolves to the same URL on both pages and downloads once.
 */
export const HERO_PHOTO_SIZES = '(max-width: 599px) 150px, 360px';
