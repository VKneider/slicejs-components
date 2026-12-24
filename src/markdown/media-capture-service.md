---
title: MediaCaptureService
route: /docs/services/media-capture-service
navLabel: MediaCaptureService
section: Services
group: Interaction
order: 69
description: Headless camera, microphone, screen capture, photo snapshot, MediaRecorder, audio volume meter, and mobile HEIC/HEIF photo normalization service.
component: MediaCaptureServiceDocumentation
generate: true
tags: [service, media, camera, microphone, audio, screen, recorder, snapshot, heic, heif, webrtc]
---

# MediaCaptureService

## Overview

`MediaCaptureService` wraps native `MediaDevices`, `MediaRecorder`, and the Web Audio `AnalyserNode` in a clean Slice.js service, plus a mobile-ready `normalizeImage()` helper that detects Android/iOS `HEIC`/`HEIF` photos, converts and resizes them to web-safe `WebP`/`JPEG`/`PNG`, and guarantees every hardware track shuts down automatically in `beforeDestroy()`.

```javascript title="Capture a photo or normalize a mobile HEIC/HEIF upload"
const media = await slice.build('MediaCaptureService', {
   singleton: true,
   // Optional client-side decoder (e.g. heic2any) for browsers without native HEIC decoding
   heicDecoder: (blob) => heic2any({ blob, toType: 'image/jpeg' }),
});

const normalized = await media.normalizeImage(pickedFile, {
   format: 'image/webp',
   maxWidth: 1600,
});
```

## API

- `checkSupport()` — returns `{ camera, microphone, screen, devices, recorder, audioMeter, webpEncode, avifEncode, heicDecoderConfigured }`.
- `isHeicFile(fileOrBlob) -> boolean` — detects `HEIC`/`HEIF` files by MIME type or extension (even when mobile browsers omit `file.type`).
- `normalizeImage(fileOrBlob, { format?, quality?, maxWidth?, heicDecoder? })` — decodes (natively or via `heicDecoder`), resizes, and returns `{ blob, file, dataUrl, width, height, format, originalFormat, wasHeic, converted }`. Throws an error with `code: 'HEIC_UNSUPPORTED'` if HEIC cannot be decoded natively and no `heicDecoder` was provided.
- `listDevices(kind?) -> Promise<MediaDeviceInfo[]>` — enumerates available cameras, microphones, or speakers.
- `startCamera(options?)` / `startAudio(options?)` / `startScreen(options?)` — returns a tracked `MediaStream`.
- `capturePhoto(videoOrStream, { format?, quality?, maxWidth? })` — returns `{ blob, dataUrl, width, height, format }`.
- `startRecording(stream, { mimeType?, timeslice?, onData?, onStop? })` — returns `{ stop(), pause(), resume(), state }`.
- `monitorVolume(stream, callback)` — emits normalized `0..1` microphone RMS levels on `requestAnimationFrame` and returns `{ stop() }`.
- `stopStream(stream)` / `stopAll()` — stops tracks immediately.
- `beforeDestroy()` — stops all streams, active recorders, and audio meters synchronously.

## Prop Scenarios

:::script label="Browser media capability inspector" expected="Shows which capture and encoding APIs are available in the current browser context"
const media = await slice.build('MediaCaptureService', { sliceId: 'demo-media-cap' });
const sup = media.checkSupport();

const grid = document.createElement('div');
grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;width:100%;max-width:560px;';

for (const [key, ok] of Object.entries(sup)) {
   const card = document.createElement('div');
   card.style.cssText = 'padding:12px 14px;border-radius:12px;border:1px solid var(--medium-color);background:var(--secondary-background-color);display:flex;justify-content:space-between;align-items:center;font-size:.82rem;font-weight:600;';
   const name = document.createElement('span');
   name.textContent = key;
   const badge = document.createElement('span');
   badge.style.cssText = `padding:2px 8px;border-radius:999px;font-size:.72rem;font-weight:700;color:#fff;background:${ok ? 'var(--success-color, #16a34a)' : 'var(--danger-color, #dc2626)'};`;
   badge.textContent = ok ? 'YES' : 'NO';
   card.append(name, badge);
   grid.appendChild(card);
}
return grid;
:::

## Best Practices

- Always call `stopStream(stream)` (or let `beforeDestroy()` run `stopAll()`) as soon as capture finishes so the browser's camera/microphone indicator turns off promptly.
- Pass a `heicDecoder` adapter (or handle `err.code === 'HEIC_UNSUPPORTED'` server-side) when accepting mobile camera roll uploads from Android/iOS users.

:::related
ImageCropper, FileUpload, Image, WebCapabilitiesService
:::
