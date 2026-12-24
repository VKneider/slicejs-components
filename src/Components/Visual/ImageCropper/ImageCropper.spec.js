import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

const SAMPLE_IMG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs><rect width="600" height="400" fill="url(#g)"/><circle cx="150" cy="120" r="60" fill="#fde68a"/><circle cx="460" cy="280" r="70" fill="#10b981"/></svg>'
);

test.describe('ImageCropper', () => {
  test('loads image, adjusts zoom/rotation/ratio, and exports cropped dataURL & Blob', async ({ mount, page }) => {
    const c = await mount('ImageCropper', {
      src: SAMPLE_IMG,
      aspectRatio: '1:1',
      outputWidth: 256,
    });

    await expect(c.locator('.slice-cropper__canvas')).toBeVisible();
    await page.waitForTimeout(150);

    const out = await page.evaluate(async () => {
      const el = window.__sliceMounted;
      el.zoom = 1.6;
      el.rotateBy(90);
      const dataUrl = el.cropToDataURL();
      const blob = await el.cropToBlob();
      const file = await el.cropToFile('avatar.png');
      return {
        zoom: el.zoom,
        rotation: el.rotation,
        hasDataUrl: dataUrl.startsWith('data:image/png;base64,'),
        blobSize: blob?.size || 0,
        fileName: file?.name || '',
      };
    });

    expect(out.zoom).toBe(1.6);
    expect(out.rotation).toBe(90);
    expect(out.hasDataUrl).toBe(true);
    expect(out.blobSize).toBeGreaterThan(200);
    expect(out.fileName).toBe('avatar.png');
    expect(c.pageErrors()).toEqual([]);
  });

  test('circle shape locks aspect ratio to 1:1 and exports cleanly', async ({ mount, page }) => {
    const c = await mount('ImageCropper', {
      src: SAMPLE_IMG,
      shape: 'circle',
      outputWidth: 160,
    });

    await page.waitForTimeout(150);
    const dataUrl = await page.evaluate(() => window.__sliceMounted.cropToDataURL());
    expect(dataUrl.startsWith('data:image/png;base64,')).toBe(true);
    await expect(c.locator('[data-ratio="16:9"]')).toBeDisabled();
    expect(c.pageErrors()).toEqual([]);
  });

  test('supports flipX/flipY, signed straighten HUD, clamped panning, and reset()', async ({ mount, page }) => {
    const c = await mount('ImageCropper', {
      src: SAMPLE_IMG,
      aspectRatio: '16:9',
      outputWidth: 480,
    });

    await page.waitForTimeout(150);
    await expect(c.locator('.slice-cropper__dims')).toContainText('480 × 270 px');

    await c.locator('[data-action="flip-x"]').click();
    await expect(c.locator('[data-action="flip-x"]')).toHaveAttribute('aria-pressed', 'true');

    const result = await page.evaluate(() => {
      const el = window.__sliceMounted;
      el.rotation = -10;
      const hudMinus = el.querySelector('.slice-cropper__dims').textContent;
      el.zoom = 1.8;
      el._offsetX = 9999;
      el._clampOffsets();
      const clampedX = Math.abs(el._offsetX);
      const rot = el.rotation;
      const fx = el.flipX;
      el.reset();
      return { clampedX, rot, fx, hudMinus, afterResetRot: el.rotation, afterResetFlipX: el.flipX };
    });

    expect(result.rot).toBe(350);
    expect(result.hudMinus).toContain('-10°');
    expect(result.hudMinus).not.toContain('350°');
    expect(result.fx).toBe(true);
    expect(result.clampedX).toBeLessThan(300);
    expect(result.afterResetRot).toBe(0);
    expect(result.afterResetFlipX).toBe(false);
    expect(c.pageErrors()).toEqual([]);
  });

  test('dragging SE corner keeps NW anchored, keeps image scale steady, and changes exported crop; dragging interior moves frame', async ({ mount, page }) => {
    const c = await mount('ImageCropper', {
      src: SAMPLE_IMG,
      aspectRatio: '16:9',
      height: 320,
      outputWidth: 320,
    });

    await page.waitForTimeout(150);

    const before = await page.evaluate(() => {
      const el = window.__sliceMounted;
      const stageRect = el.$stage.getBoundingClientRect();
      const { w, h } = el._stageDims();
      return {
        box: { ...el._box },
        scale: el._effectiveScale(w, h, el._box),
        stageLeft: stageRect.left,
        stageTop: stageRect.top,
        dataUrl: el.cropToDataURL(),
      };
    });

    // 1. Drag bottom-right (SE) corner inward by (-80, -45)
    const seX = before.stageLeft + before.box.x + before.box.w;
    const seY = before.stageTop + before.box.y + before.box.h;
    await page.mouse.move(seX, seY);
    await page.mouse.down();
    await page.mouse.move(seX - 80, seY - 45, { steps: 6 });
    await page.mouse.up();

    const afterResize = await page.evaluate(() => {
      const el = window.__sliceMounted;
      const { w, h } = el._stageDims();
      return {
        box: { ...el._box },
        scale: el._effectiveScale(w, h, el._box),
        dataUrl: el.cropToDataURL(),
      };
    });

    // Top-left corner stayed anchored within 1px, box actually shrank, image scale NEVER changed, crop changed!
    expect(Math.abs(afterResize.box.x - before.box.x)).toBeLessThan(1.5);
    expect(Math.abs(afterResize.box.y - before.box.y)).toBeLessThan(1.5);
    expect(afterResize.box.w).toBeLessThan(before.box.w - 40);
    expect(Math.abs(afterResize.scale - before.scale)).toBeLessThan(0.0001);
    expect(afterResize.dataUrl).not.toBe(before.dataUrl);

    // 2. Drag interior of the smaller crop box right & down — frame moves cleanly at zoom = 1
    const midX = before.stageLeft + afterResize.box.x + afterResize.box.w / 2;
    const midY = before.stageTop + afterResize.box.y + afterResize.box.h / 2;
    await page.mouse.move(midX, midY);
    await page.mouse.down();
    await page.mouse.move(midX + 55, midY + 30, { steps: 5 });
    await page.mouse.up();

    const afterMove = await page.evaluate(() => ({
      box: { ...window.__sliceMounted._box },
      dataUrl: window.__sliceMounted.cropToDataURL(),
    }));

    expect(afterMove.box.x).toBeGreaterThan(afterResize.box.x + 30);
    expect(afterMove.box.y).toBeGreaterThan(afterResize.box.y + 15);
    expect(afterMove.dataUrl).not.toBe(afterResize.dataUrl);
    expect(c.pageErrors()).toEqual([]);
  });
});
