import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

const SVG_GREEN = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="250"><rect width="100%" height="100%" fill="#10b981"/><text x="50%" y="50%" fill="#fff" font-size="24" text-anchor="middle" dy=".3em">LOADED</text></svg>'
);

const SVG_FALLBACK = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200"><rect width="100%" height="100%" fill="#6366f1"/><text x="50%" y="50%" fill="#fff" font-size="20" text-anchor="middle" dy=".3em">FALLBACK</text></svg>'
);

test.describe('Image', () => {
  test('renders presets, caption, badge, responsive sources, and fires onLoad', async ({ mount, page }) => {
    const c = await mount('Image', {
      src: SVG_GREEN,
      alt: 'Hero landscape',
      preset: 'card',
      caption: 'Mountain vista',
      badge: '4K',
      hoverEffect: 'zoom',
      responsiveSrc: {
        sm: SVG_GREEN,
        md: SVG_GREEN,
        lg: SVG_GREEN,
      },
    });

    await expect(c.locator('.slice-image')).toHaveAttribute('data-status', 'loaded');
    await expect(c.locator('.slice-image')).toHaveAttribute('data-preset', 'card');
    await expect(c.locator('.slice-image__badge')).toHaveText('4K');
    await expect(c.locator('.slice-image__caption--below')).toHaveText('Mountain vista');
    await expect(c.locator('picture source')).toHaveCount(2);

    const size = await page.evaluate(() => window.__sliceMounted.getNaturalSize());
    expect(size.width).toBe(400);
    expect(size.height).toBe(250);
    expect(c.pageErrors()).toEqual([]);
  });

  test('falls back to fallbackSrc on broken primary src', async ({ mount }) => {
    const c = await mount('Image', {
      src: 'http://127.0.0.1:1/does-not-exist.png',
      fallbackSrc: SVG_FALLBACK,
      alt: 'Fallback test',
      preset: 'square',
    });

    await expect(c.locator('.slice-image')).toHaveAttribute('data-status', 'loaded', { timeout: 5000 });
    await expect(c.locator('.slice-image__error')).toBeHidden();
    expect(c.pageErrors()).toEqual([]);
  });

  test('shows retryable error state when image fails with no fallback', async ({ mount }) => {
    const c = await mount('Image', {
      src: 'http://127.0.0.1:1/broken-image.png',
      alt: 'Broken',
      retryable: true,
    });

    await expect(c.locator('.slice-image')).toHaveAttribute('data-status', 'error', { timeout: 5000 });
    await expect(c.locator('.slice-image__error')).toBeVisible();
    await expect(c.locator('.slice-image__retry-btn')).toBeVisible();
    expect(c.pageErrors()).toEqual([]);
  });

  test('zoomable opens Slice Lightbox on click', async ({ mount, page }) => {
    const c = await mount('Image', {
      src: SVG_GREEN,
      alt: 'Zoomable preview',
      zoomable: true,
      preset: 'card',
    });

    await expect(c.locator('.slice-image')).toHaveAttribute('data-status', 'loaded');
    await expect(c.locator('.slice-image__zoom-btn')).toBeVisible();
    await c.locator('.slice-image__zoom-btn').click();
    await expect(page.locator('slice-lightbox .slice-lightbox[open], slice-lightbox dialog[open]')).toBeVisible({ timeout: 4000 });
    expect(c.pageErrors()).toEqual([]);
  });

  test('loader + widths auto-generates srcset and transforms primary src', async ({ mount, page }) => {
    const c = await mount('Image', {
      src: SVG_GREEN,
      alt: 'Loader test',
      widths: [400, 800, 1200],
      quality: 85,
    });

    const out = await page.evaluate(() => {
      const el = window.__sliceMounted;
      el.loader = ({ src, width, quality }) => `${src}#w=${width || 'auto'}&q=${quality}`;
      const img = el.querySelector('.slice-image__img');
      return {
        srcset: img.getAttribute('srcset') || '',
        src: img.getAttribute('src') || '',
      };
    });

    expect(out.srcset).toContain('#w=400&q=85 400w');
    expect(out.srcset).toContain('#w=800&q=85 800w');
    expect(out.srcset).toContain('#w=1200&q=85 1200w');
    expect(out.src).toContain('#w=800&q=85');
    expect(c.pageErrors()).toEqual([]);
  });

  test('galleryGroup collects sibling Image components into a shared Lightbox gallery', async ({ mountHtml }) => {
    const h = await mountHtml('<div id="gal"></div>');
    const { page } = h;

    const result = await page.evaluate(async ([imgA, imgB]) => {
      const host = document.getElementById('gal');
      const a = await window.slice.build('Image', {
        src: imgA,
        alt: 'Photo 1',
        caption: 'First',
        zoomable: true,
        galleryGroup: 'trip-2026',
      });
      const b = await window.slice.build('Image', {
        src: imgB,
        alt: 'Photo 2',
        caption: 'Second',
        zoomable: true,
        galleryGroup: 'trip-2026',
      });
      host.append(a, b);
      await new Promise((r) => setTimeout(r, 80));

      const collected = b._collectGalleryItems();
      window.slice.controller.destroyComponent(a);
      window.slice.controller.destroyComponent(b);
      return {
        count: collected.items.length,
        index: collected.index,
        captions: collected.items.map((i) => i.caption),
      };
    }, [SVG_GREEN, SVG_FALLBACK]);

    expect(result.count).toBe(2);
    expect(result.index).toBe(1);
    expect(result.captions).toEqual(['First', 'Second']);
  });
});
