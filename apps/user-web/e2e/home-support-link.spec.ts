import { expect, test } from '@playwright/test';

// The hero's support link plays a short press animation, then navigates.
test.describe('home hero support link', () => {
  const link = (page: import('@playwright/test').Page) =>
    page.locator('main').getByRole('link', { name: 'Підтримати' }).first();

  test('a click navigates to the support page after the animation', async ({ page }) => {
    await page.goto('/');
    await link(page).click();
    await expect(link(page)).toHaveClass(/is-pressed/);
    await expect(page).toHaveURL('/support');
  });

  test('Enter on the focused link navigates too', async ({ page }) => {
    await page.goto('/');
    await link(page).focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL('/support');
  });

  test('a modified click opens a new tab and leaves this page as it is', async ({
    context,
    isMobile,
    page,
  }) => {
    test.skip(isMobile, 'no modifier keys on a phone');
    await page.goto('/');
    const [tab] = await Promise.all([
      context.waitForEvent('page'),
      link(page).click({ modifiers: ['ControlOrMeta'] }),
    ]);
    // The tab opens on about:blank first; wait for the navigation itself, not its load.
    await expect(tab).toHaveURL(/\/support$/);
    await expect(page).toHaveURL('/');
    await expect(link(page)).not.toHaveClass(/is-pressed/);
  });

  test('with reduced motion it navigates without the animation', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await link(page).click();
    await expect(page).toHaveURL('/support');
  });
});
