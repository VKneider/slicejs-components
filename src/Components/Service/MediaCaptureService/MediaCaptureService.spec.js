import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

test.describe('MediaCaptureService', () => {
  test('reports browser capability flags and manages stream lifecycle & cleanup', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    const { page } = h;

    const result = await page.evaluate(async () => {
      const svc = await window.slice.build('MediaCaptureService', {
        sliceId: 'media-test-1',
        photoFormat: 'image/webp',
        photoQuality: 0.85,
      });

      const support = svc.checkSupport();

      const canvas = document.createElement('canvas');
      canvas.width = 160;
      canvas.height = 120;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#9333ea';
      ctx.fillRect(0, 0, 160, 120);
      const stream = canvas.captureStream(15);

      svc._trackStream(stream);
      const activeBefore = svc.activeStreamCount;
      const trackStateBefore = stream.getTracks()[0].readyState;

      svc.stopAll();
      const activeAfter = svc.activeStreamCount;
      const trackStateAfter = stream.getTracks()[0].readyState;

      window.slice.controller.destroyComponent(svc);

      return {
        support,
        activeBefore,
        activeAfter,
        trackStateBefore,
        trackStateAfter,
      };
    });

    expect(typeof result.support.camera).toBe('boolean');
    expect(typeof result.support.recorder).toBe('boolean');
    expect(typeof result.support.webpEncode).toBe('boolean');
    expect(result.activeBefore).toBe(1);
    expect(result.trackStateBefore).toBe('live');
    expect(result.activeAfter).toBe(0);
    expect(result.trackStateAfter).toBe('ended');
  });

  test('detects HEIC/HEIF files and normalizes via pluggable heicDecoder or reports HEIC_UNSUPPORTED', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    const { page } = h;

    const result = await page.evaluate(async () => {
      const svc = await window.slice.build('MediaCaptureService', {
        sliceId: 'media-test-heic',
      });

      const heicByName = new File([new Uint8Array([0, 1, 2, 3])], 'IMG_2026.HEIC', { type: '' });
      const heicByMime = new File([new Uint8Array([0, 1, 2, 3])], 'photo.bin', { type: 'image/heif' });
      const jpgFile = new File([new Uint8Array([0, 1])], 'photo.jpg', { type: 'image/jpeg' });

      const detected = {
        byName: svc.isHeicFile(heicByName),
        byMime: svc.isHeicFile(heicByMime),
        jpg: svc.isHeicFile(jpgFile),
      };

      // Without decoder on Chromium, HEIC should reject with code HEIC_UNSUPPORTED
      let unsupportedCode = '';
      try {
        await svc.normalizeImage(heicByName);
      } catch (err) {
        unsupportedCode = err.code || '';
      }

      // With a pluggable heicDecoder returning a valid PNG Blob, normalizeImage converts and resizes cleanly
      const canvas = document.createElement('canvas');
      canvas.width = 400;
      canvas.height = 200;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#10b981';
      ctx.fillRect(0, 0, 400, 200);
      const validPng = await new Promise((r) => canvas.toBlob(r, 'image/png'));

      const normalized = await svc.normalizeImage(heicByName, {
        format: 'image/webp',
        maxWidth: 200,
        heicDecoder: async () => validPng,
      });

      window.slice.controller.destroyComponent(svc);

      return {
        detected,
        unsupportedCode,
        normalized: {
          width: normalized.width,
          height: normalized.height,
          format: normalized.format,
          wasHeic: normalized.wasHeic,
          converted: normalized.converted,
          fileName: normalized.file.name,
        },
      };
    });

    expect(result.detected).toEqual({ byName: true, byMime: true, jpg: false });
    expect(result.unsupportedCode).toBe('HEIC_UNSUPPORTED');
    expect(result.normalized.width).toBe(200);
    expect(result.normalized.height).toBe(100);
    expect(result.normalized.wasHeic).toBe(true);
    expect(result.normalized.converted).toBe(true);
    expect(result.normalized.fileName).toBe('IMG_2026.webp');
  });

  test('stops acquired stream immediately if destroyed while getUserMedia is pending', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    const { page } = h;

    const result = await page.evaluate(async () => {
      const svc = await window.slice.build('MediaCaptureService', { sliceId: 'media-test-race' });

      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const fakeStream = canvas.captureStream(5);

      let resolveGum;
      const origMd = navigator.mediaDevices;
      const fakeMd = { getUserMedia: () => new Promise((r) => { resolveGum = r; }) };
      Object.defineProperty(navigator, 'mediaDevices', { value: fakeMd, configurable: true });

      let rejected = false;
      try {
        const pending = svc.startCamera().catch(() => { rejected = true; });
        window.slice.controller.destroyComponent(svc);
        resolveGum(fakeStream);
        await pending;
      } finally {
        Object.defineProperty(navigator, 'mediaDevices', { value: origMd, configurable: true });
      }

      return {
        rejected,
        trackState: fakeStream.getTracks()[0].readyState,
        activeStreams: svc.activeStreamCount,
      };
    });

    expect(result.rejected).toBe(true);
    expect(result.trackState).toBe('ended');
    expect(result.activeStreams).toBe(0);
  });
});
