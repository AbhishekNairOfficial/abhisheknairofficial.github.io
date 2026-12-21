import { expect, test } from '@playwright/test';

test.describe('Home page', () => {
  test('loads and shows main sections', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1 })).toContainText('Abhishek');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Panthalingal');
    await expect(page.getByText('Director, AI & Analytics Practice at Rhombuz LLC').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: /^experience$/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /selected work/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /^expertise$/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /^now$/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /^clients$/i })).toBeVisible();
  });

  test('has a single top-level heading', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  });

  test('resume link points to PDF', async ({ page }) => {
    await page.goto('/');

    const resumeLink = page.getByRole('link', { name: /resume/i }).first();
    await expect(resumeLink).toBeVisible();
    const href = await resumeLink.getAttribute('href');
    expect(href?.endsWith('resume.pdf')).toBeTruthy();
  });

  test('skip to main content link is present', async ({ page }) => {
    await page.goto('/');

    const skipLink = page.getByRole('link', { name: /skip to main content/i });
    await expect(skipLink).toHaveAttribute('href', '#main');
    await skipLink.focus();
    await expect(skipLink).toBeVisible();
  });

  test('brand link targets main content', async ({ page }) => {
    await page.goto('/');

    const brand = page.getByRole('link', { name: /back to main content/i });
    await expect(brand).toHaveAttribute('href', '#main');
  });

  test('primary navigation landmark is labeled', async ({ page }) => {
    await page.goto('/');

    const nav = page.getByRole('navigation', { name: /^primary$/i });
    await expect(nav).toBeVisible();
    await expect(nav.getByRole('link', { name: /^experience$/i })).toBeVisible();
    await expect(nav.getByRole('link', { name: /^work$/i })).toBeVisible();
    await expect(nav.getByRole('link', { name: /^now$/i })).toBeVisible();
    await expect(nav.getByRole('link', { name: /^contact$/i })).toBeVisible();
  });

  test('social links announce opening in a new tab', async ({ page }) => {
    await page.goto('/');

    const social = page.getByRole('link', { name: /opens in new tab/i });
    await expect(social.first()).toBeVisible();
  });

  test('theme toggle exposes pressed state', async ({ page }) => {
    await page.goto('/');

    const toggle = page.getByRole('button', { name: /switch to (light|dark) mode/i });
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-pressed', /true|false/);
  });

  test('work filters reduce the case-study grid', async ({ page }) => {
    await page.goto('/');

    const cards = page.locator('#work article');
    await expect(cards).toHaveCount(6);

    await page.getByRole('button', { name: /ai & data/i }).click();
    await expect(page.locator('#work article:visible')).toHaveCount(3);

    await page.getByRole('button', { name: /all/i }).click();
    await expect(page.locator('#work article:visible')).toHaveCount(6);
  });

  test('does not overflow horizontally at key breakpoints', async ({ page }) => {
    const widths = [375, 768, 1024, 1440];
    await page.goto('/');

    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth - document.documentElement.clientWidth;
      });
      expect(overflow, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(1);
    }
  });

  test('mobile menu exposes dialog semantics and Escape closes it', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const menuBtn = page.getByRole('button', { name: /open menu|close menu/i });
    await expect(menuBtn).toBeVisible();
    await expect(menuBtn).toHaveAttribute('aria-expanded', 'false');

    await menuBtn.click();
    await expect(menuBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('dialog', { name: /site menu/i })).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
  });

  test('mobile menu dialog traps Tab and Shift+Tab, Escape restores trigger focus', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const menuBtn = page.getByRole('button', { name: /open menu|close menu/i });
    await menuBtn.click();

    const dialog = page.getByRole('dialog', { name: /site menu/i });
    await expect(dialog).toBeVisible();

    const firstLink = dialog.getByRole('link', { name: /^work$/i });
    const lastLink = dialog.getByRole('link', { name: /^resume$/i });
    await expect(firstLink).toBeFocused();

    const tabStops = dialog.getByRole('link');
    const stopCount = await tabStops.count();
    expect(stopCount).toBeGreaterThan(1);

    for (let i = 0; i < stopCount + 2; i += 1) {
      await page.keyboard.press('Tab');
      await expect(dialog.locator(':focus')).toHaveCount(1);
    }

    await firstLink.focus();
    await page.keyboard.press('Shift+Tab');
    await expect(lastLink).toBeFocused();

    await page.keyboard.press('Tab');
    await expect(firstLink).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
    await expect(menuBtn).toBeFocused();
  });
});
