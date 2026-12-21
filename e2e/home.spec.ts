import { expect, test } from '@playwright/test';

test.describe('Home page', () => {
  test('loads and shows main sections', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1 })).toContainText('Abhishek');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Panthalingal');
    await expect(page.getByText('Director, AI & Analytics Practice at Rhombuz LLC').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: /^systems$/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /^experience$/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /selected work/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /^expertise$/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /^now$/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /^clients$/i })).toBeVisible();
    await expect(page.getByText(/systems beyond the browser/i)).toHaveCount(0);
  });

  test('hero wordmark is centered inside the container', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);

    const wordmark = page.locator('.hero-wordmark');
    const primary = page.locator('.hero-band-primary');
    const accent = page.locator('.hero-band-accent');
    const box = await wordmark.boundingBox();
    const primaryBox = await primary.boundingBox();
    const accentBox = await accent.boundingBox();
    expect(box && primaryBox && accentBox).toBeTruthy();
    if (!box || !primaryBox || !accentBox) {
      return;
    }

    expect(primaryBox.width).toBeLessThanOrEqual(box.width + 1);
    expect(accentBox.width).toBeLessThanOrEqual(box.width + 1);
    const primarySkew = Math.abs((primaryBox.x - box.x) - ((box.x + box.width) - (primaryBox.x + primaryBox.width)));
    const accentSkew = Math.abs((accentBox.x - box.x) - ((box.x + box.width) - (accentBox.x + accentBox.width)));
    expect(primarySkew).toBeLessThan(8);
    expect(accentSkew).toBeLessThan(8);
  });

  test('experience programs are labeled rows, not a wall of text', async ({ page }) => {
    await page.goto('/');

    const experience = page.locator('#experience');
    await expect(experience.getByText('T-Mobile — Executive Network Analytics')).toBeVisible();
    await expect(experience.getByText('T-Mobile — AI & Anomaly Detection')).toBeVisible();
    await expect(experience.getByText('T-Mobile — Cloud Engineering')).toBeVisible();
    await expect(experience.getByText('T-Mobile — Supply Chain')).toBeVisible();
    await expect(experience.getByText('TOMRA — Industrial Application')).toBeVisible();
    await expect(experience.getByText(/^internal$/i)).toBeVisible();
    await expect(experience.getByText(/^albertsons$/i)).toBeVisible();
    await expect(experience.getByText(/^comcast$/i)).toBeVisible();
  });

  test('selected work cards in a desktop row share height', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);

    const cards = page.locator('#work article:visible');
    await expect(cards).toHaveCount(6);

    const boxes = [];
    const count = await cards.count();
    for (let index = 0; index < count; index += 1) {
      const box = await cards.nth(index).boundingBox();
      expect(box).toBeTruthy();
      if (box) {
        boxes.push(box);
      }
    }

    const pairStep = 2;
    const maxDelta = 2;
    for (let index = 0; index < boxes.length; index += pairStep) {
      const left = boxes[index];
      const right = boxes[index + 1];
      expect(Math.abs(left.y - right.y)).toBeLessThan(maxDelta);
      expect(Math.abs(left.height - right.height)).toBeLessThan(maxDelta);
    }
  });

  test('has a single top-level heading', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  });

  test('renders Archivo Black, Inter, and JetBrains Mono instead of serif fallback', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);

    const fonts = await page.evaluate(() => {
      const firstFamily = (value: string) => {
        return value.split(',')[0].trim().replace(/['"]/g, '');
      };
      const heading = document.querySelector('h1');
      const wordmark = document.querySelector('.hero-band-primary');
      const body = document.body;
      const mono = document.querySelector('nav a');
      const h1Family = heading ? getComputedStyle(heading).fontFamily : '';
      const wordmarkFamily = wordmark ? getComputedStyle(wordmark).fontFamily : '';
      const bodyFamily = getComputedStyle(body).fontFamily;
      const monoFamily = mono ? getComputedStyle(mono).fontFamily : '';
      const serifNames = /^(times|times new roman|georgia|serif)$/i;
      return {
        h1: h1Family,
        wordmark: wordmarkFamily,
        body: bodyFamily,
        mono: monoFamily,
        displayVar: getComputedStyle(document.documentElement)
          .getPropertyValue('--font-display'),
        sansVar: getComputedStyle(document.documentElement)
          .getPropertyValue('--font-sans'),
        archivoVar: getComputedStyle(document.documentElement)
          .getPropertyValue('--font-archivo'),
        loaded: {
          archivoBlack: document.fonts.check('16px "Archivo Black"'),
          inter: document.fonts.check('16px Inter'),
          jetbrains: document.fonts.check('16px "JetBrains Mono"'),
        },
        serifFallback: {
          h1: serifNames.test(firstFamily(h1Family || 'serif')),
          body: serifNames.test(firstFamily(bodyFamily)),
        },
      };
    });

    expect(fonts.displayVar, 'display token').toMatch(/archivo black/i);
    expect(fonts.sansVar, 'sans token').toMatch(/inter/i);
    expect(fonts.archivoVar, 'archivo token').toMatch(/archivo/i);
    expect(fonts.h1, 'h1 computed family').toMatch(/archivo black/i);
    expect(fonts.wordmark, 'wordmark computed family').toMatch(/archivo black/i);
    expect(fonts.body, 'body computed family').toMatch(/inter/i);
    expect(fonts.mono, 'nav computed family').toMatch(/jetbrains mono/i);
    expect(fonts.serifFallback.h1, 'h1 must not be serif').toBe(false);
    expect(fonts.serifFallback.body, 'body must not be serif').toBe(false);
    expect(fonts.loaded.archivoBlack).toBe(true);
    expect(fonts.loaded.inter).toBe(true);
    expect(fonts.loaded.jetbrains).toBe(true);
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
