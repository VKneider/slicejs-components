// Headless camera, microphone, screen capture, snapshot, recording, live volume
// monitoring, and mobile image normalization (including HEIC/HEIF detection and
// conversion pipeline) built on native MediaDevices, MediaRecorder, and Web Audio.

const HEIC_MIME_RE = /^image\/(heic|heif)(-sequence)?$/i;
const HEIC_EXT_RE = /\.(heic|heif)$/i;

export default class MediaCaptureService {
   static props = {
      defaultVideoConstraints: { type: 'object', default: null },
      defaultAudioConstraints: { type: 'object', default: null },
      photoFormat: {
         type: 'string',
         default: 'image/jpeg',
         allowedValues: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
      },
      photoQuality: { type: 'number', default: 0.92 },
      // Optional external HEIC/HEIF decoder adapter: async (blob) => Blob | ImageBitmap
      // Used automatically when the browser cannot decode HEIC natively (e.g. Chromium/Firefox).
      heicDecoder: { type: 'function', default: null },
   };

   constructor(props = {}) {
      this._videoConstraints = { facingMode: 'user' };
      this._audioConstraints = true;
      this._photoFmt = 'image/jpeg';
      this._photoQual = 0.92;
      this._heicDecoderFn = null;

      this._streams = new Set();
      this._recorders = new Set();
      this._monitors = new Set();
      this._objectUrls = new Set();
      this._destroyed = false;

      slice.controller.setComponentProps(this, props || {});
   }

   // ── Props ──────────────────────────────────────────────────────

   get defaultVideoConstraints() { return this._videoConstraints; }
   set defaultVideoConstraints(v) {
      if (v && typeof v === 'object') this._videoConstraints = { ...v };
   }

   get defaultAudioConstraints() { return this._audioConstraints; }
   set defaultAudioConstraints(v) {
      if (typeof v === 'boolean' || (v && typeof v === 'object')) {
         this._audioConstraints = typeof v === 'object' ? { ...v } : v;
      }
   }

   get photoFormat() { return this._photoFmt; }
   set photoFormat(v) {
      if (['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(v)) this._photoFmt = v;
   }

   get photoQuality() { return this._photoQual; }
   set photoQuality(v) {
      const n = Number(v);
      if (Number.isFinite(n) && n > 0 && n <= 1) this._photoQual = n;
   }

   get heicDecoder() { return this._heicDecoderFn; }
   set heicDecoder(v) {
      this._heicDecoderFn = typeof v === 'function' ? v : null;
   }

   get activeStreamCount() { return this._streams.size; }

   // ── Capabilities & Devices ─────────────────────────────────────

   _canEncodeFormat(mime) {
      if (typeof document === 'undefined') return false;
      try {
         const c = document.createElement('canvas');
         c.width = 2;
         c.height = 2;
         return c.toDataURL(mime).startsWith(`data:${mime}`);
      } catch {
         return false;
      }
   }

   checkSupport() {
      const md = typeof navigator !== 'undefined' ? navigator.mediaDevices : null;
      return {
         camera: Boolean(md && typeof md.getUserMedia === 'function'),
         microphone: Boolean(md && typeof md.getUserMedia === 'function'),
         screen: Boolean(md && typeof md.getDisplayMedia === 'function'),
         devices: Boolean(md && typeof md.enumerateDevices === 'function'),
         recorder: typeof MediaRecorder === 'function',
         audioMeter: typeof AudioContext === 'function' || typeof webkitAudioContext === 'function',
         webpEncode: this._canEncodeFormat('image/webp'),
         avifEncode: this._canEncodeFormat('image/avif'),
         heicDecoderConfigured: Boolean(this._heicDecoderFn),
      };
   }

   async listDevices(kind = '') {
      const md = typeof navigator !== 'undefined' ? navigator.mediaDevices : null;
      if (!md || typeof md.enumerateDevices !== 'function') return [];
      const list = await md.enumerateDevices();
      return kind ? list.filter((d) => d.kind === kind) : list;
   }

   // ── HEIC / Mobile Photo Detection & Normalization ──────────────

   isHeicFile(fileOrBlob) {
      if (!fileOrBlob) return false;
      const mime = typeof fileOrBlob.type === 'string' ? fileOrBlob.type.trim() : '';
      const name = typeof fileOrBlob.name === 'string' ? fileOrBlob.name.trim() : '';
      return HEIC_MIME_RE.test(mime) || HEIC_EXT_RE.test(name);
   }

   async _decodeToDrawable(blob) {
      if (typeof createImageBitmap === 'function') {
         try {
            const bmp = await createImageBitmap(blob);
            return {
               drawable: bmp,
               width: bmp.width,
               height: bmp.height,
               release: () => bmp.close?.(),
            };
         } catch {
            // Fall through to HTMLImageElement decode
         }
      }

      const url = URL.createObjectURL(blob);
      try {
         const img = await new Promise((resolve, reject) => {
            const el = new window.Image();
            el.onload = () => resolve(el);
            el.onerror = () => reject(new Error('Browser could not decode image blob'));
            el.src = url;
         });
         return {
            drawable: img,
            width: img.naturalWidth,
            height: img.naturalHeight,
            release: () => URL.revokeObjectURL(url),
         };
      } catch (err) {
         URL.revokeObjectURL(url);
         throw err;
      }
   }

   /**
    * Normalizes a mobile photo (JPEG, PNG, WebP, AVIF, or HEIC/HEIF from Android/iOS)
    * into a web-safe Blob/File/dataURL with optional resizing.
    */
   async normalizeImage(fileOrBlob, options = {}) {
      if (!fileOrBlob || !(fileOrBlob instanceof Blob)) {
         throw new Error('normalizeImage expects a File or Blob');
      }

      const requestedFormat = options.format || this._photoFmt;
      const format = this._canEncodeFormat(requestedFormat) ? requestedFormat : 'image/jpeg';
      const quality = options.quality ?? this._photoQual;
      const maxWidth = Number(options.maxWidth) || 0;
      const decoder = typeof options.heicDecoder === 'function' ? options.heicDecoder : this._heicDecoderFn;
      const isHeic = this.isHeicFile(fileOrBlob);
      const originalFormat = fileOrBlob.type || (isHeic ? 'image/heic' : 'unknown');

      let workingBlob = fileOrBlob;
      let decoded = null;

      try {
         decoded = await this._decodeToDrawable(workingBlob);
      } catch (nativeErr) {
         if (isHeic && decoder) {
            const out = await decoder(fileOrBlob);
            if (out instanceof Blob) {
               workingBlob = out;
               decoded = await this._decodeToDrawable(workingBlob);
            } else if (out && typeof out.width === 'number' && typeof out.height === 'number') {
               decoded = { drawable: out, width: out.width, height: out.height, release: () => out.close?.() };
            } else {
               throw new Error('heicDecoder must return a Blob or ImageBitmap');
            }
         } else if (isHeic) {
            const err = new Error(
               'HEIC/HEIF decoding is not supported natively in this browser. Provide a `heicDecoder` adapter (for example `heic2any`) to convert HEIC photos client-side.'
            );
            err.code = 'HEIC_UNSUPPORTED';
            throw err;
         } else {
            throw nativeErr;
         }
      }

      try {
         const scale = maxWidth > 0 && decoded.width > maxWidth ? maxWidth / decoded.width : 1;
         const width = Math.max(1, Math.round(decoded.width * scale));
         const height = Math.max(1, Math.round(decoded.height * scale));

         const canvas = document.createElement('canvas');
         canvas.width = width;
         canvas.height = height;
         const ctx = canvas.getContext('2d');
         ctx.drawImage(decoded.drawable, 0, 0, width, height);

         const dataUrl = canvas.toDataURL(format, quality);
         const blob = await new Promise((resolve) => canvas.toBlob(resolve, format, quality));
         if (!blob) {
            throw new Error(`Failed to encode normalized image as ${format}`);
         }
         const ext = format.split('/')[1] || 'jpg';
         const baseName = (fileOrBlob.name || 'photo').replace(/\.[^.]+$/, '');
         const file = new File([blob], `${baseName}.${ext}`, { type: format });

         return {
            blob,
            file,
            dataUrl,
            width,
            height,
            format,
            originalFormat,
            wasHeic: isHeic,
            converted: isHeic || format !== originalFormat || scale !== 1,
         };
      } finally {
         decoded?.release?.();
      }
   }

   // ── Stream Acquisition ─────────────────────────────────────────

   async startCamera(options = {}) {
      if (this._destroyed) throw new Error('MediaCaptureService has been destroyed');
      const md = navigator?.mediaDevices;
      if (!md?.getUserMedia) throw new Error('Camera capture is not supported in this browser');
      const constraints = {
         video: options.video ?? { ...this._videoConstraints },
         audio: options.audio ?? false,
      };
      const stream = await md.getUserMedia(constraints);
      if (this._destroyed) {
         this.stopStream(stream);
         throw new Error('MediaCaptureService was destroyed while acquiring camera stream');
      }
      this._trackStream(stream);
      return stream;
   }

   async startAudio(options = {}) {
      if (this._destroyed) throw new Error('MediaCaptureService has been destroyed');
      const md = navigator?.mediaDevices;
      if (!md?.getUserMedia) throw new Error('Microphone capture is not supported in this browser');
      const constraints = {
         audio: options.audio ?? this._audioConstraints,
         video: false,
      };
      const stream = await md.getUserMedia(constraints);
      if (this._destroyed) {
         this.stopStream(stream);
         throw new Error('MediaCaptureService was destroyed while acquiring audio stream');
      }
      this._trackStream(stream);
      return stream;
   }

   async startScreen(options = {}) {
      if (this._destroyed) throw new Error('MediaCaptureService has been destroyed');
      const md = navigator?.mediaDevices;
      if (!md?.getDisplayMedia) throw new Error('Screen capture is not supported in this browser');
      const constraints = {
         video: options.video ?? true,
         audio: options.audio ?? false,
      };
      const stream = await md.getDisplayMedia(constraints);
      if (this._destroyed) {
         this.stopStream(stream);
         throw new Error('MediaCaptureService was destroyed while acquiring screen stream');
      }
      this._trackStream(stream);
      return stream;
   }

   _trackStream(stream) {
      if (!stream) return;
      this._streams.add(stream);
      for (const track of stream.getTracks()) {
         track.addEventListener('ended', () => {
            if (stream.getTracks().every((t) => t.readyState === 'ended')) {
               this._streams.delete(stream);
            }
         }, { once: true });
      }
   }

   stopStream(stream) {
      if (!stream) return;
      try {
         for (const track of stream.getTracks()) track.stop();
      } catch { /* already stopped */ }
      this._streams.delete(stream);
   }

   revokeUrl(url) {
      if (!url || !this._objectUrls.has(url)) return;
      this._objectUrls.delete(url);
      try {
         URL.revokeObjectURL(url);
      } catch { /* noop */ }
   }

   stopAll() {
      for (const stopMonitor of [...this._monitors]) {
         try { stopMonitor(); } catch { /* noop */ }
      }
      this._monitors.clear();

      for (const rec of [...this._recorders]) {
         try {
            if (rec.state !== 'inactive') rec.stop();
         } catch { /* noop */ }
      }
      this._recorders.clear();

      for (const stream of [...this._streams]) {
         this.stopStream(stream);
      }
      this._streams.clear();

      for (const url of [...this._objectUrls]) {
         this.revokeUrl(url);
      }
      this._objectUrls.clear();
   }

   // ── Photo Snapshot ─────────────────────────────────────────────

   async _waitForVideoFrame(video, timeoutMs = 1500) {
      if (video.videoWidth > 0 && video.videoHeight > 0) return;
      await new Promise((resolve) => {
         let done = false;
         const finish = () => {
            if (done) return;
            done = true;
            clearTimeout(timer);
            video.removeEventListener('loadedmetadata', finish);
            video.removeEventListener('loadeddata', finish);
            resolve();
         };
         const timer = setTimeout(finish, timeoutMs);
         video.addEventListener('loadedmetadata', finish, { once: true });
         video.addEventListener('loadeddata', finish, { once: true });
      });
   }

   async capturePhoto(source, options = {}) {
      const requestedFormat = options.format || this._photoFmt;
      const format = this._canEncodeFormat(requestedFormat) ? requestedFormat : 'image/jpeg';
      const quality = options.quality ?? this._photoQual;
      const maxWidth = Number(options.maxWidth) || 0;

      let video = null;
      let tempVideo = false;
      if (source instanceof HTMLVideoElement) {
         video = source;
      } else if (source && typeof source.getVideoTracks === 'function') {
         video = document.createElement('video');
         video.muted = true;
         video.playsInline = true;
         video.srcObject = source;
         await video.play();
         await this._waitForVideoFrame(video);
         tempVideo = true;
      } else {
         throw new Error('capturePhoto expects an HTMLVideoElement or MediaStream');
      }

      try {
         const rawW = video.videoWidth || 640;
         const rawH = video.videoHeight || 480;
         const scale = maxWidth > 0 && rawW > maxWidth ? maxWidth / rawW : 1;
         const width = Math.max(1, Math.round(rawW * scale));
         const height = Math.max(1, Math.round(rawH * scale));

         const canvas = document.createElement('canvas');
         canvas.width = width;
         canvas.height = height;
         const ctx = canvas.getContext('2d');
         ctx.drawImage(video, 0, 0, width, height);

         const dataUrl = canvas.toDataURL(format, quality);
         const blob = await new Promise((resolve) => canvas.toBlob(resolve, format, quality));
         if (!blob) {
            throw new Error(`Failed to encode captured photo as ${format}`);
         }
         return { blob, dataUrl, width, height, format };
      } finally {
         if (tempVideo && video) {
            video.pause();
            video.srcObject = null;
         }
      }
   }

   // ── Recording ──────────────────────────────────────────────────

   startRecording(stream, options = {}) {
      if (this._destroyed) throw new Error('MediaCaptureService has been destroyed');
      if (typeof MediaRecorder !== 'function') throw new Error('MediaRecorder is not supported');
      if (!stream) throw new Error('A MediaStream is required to start recording');

      const recOptions = {};
      if (options.mimeType && MediaRecorder.isTypeSupported?.(options.mimeType)) {
         recOptions.mimeType = options.mimeType;
      }
      if (Number.isFinite(options.bitsPerSecond)) {
         recOptions.bitsPerSecond = options.bitsPerSecond;
      }

      const recorder = new MediaRecorder(stream, recOptions);
      const chunks = [];
      const startedAt = Date.now();
      let resolveStop = null;

      const stoppedPromise = new Promise((resolve) => {
         resolveStop = resolve;
      });

      recorder.ondataavailable = (e) => {
         if (e.data && e.data.size > 0) {
            chunks.push(e.data);
            options.onData?.(e.data);
         }
      };

      recorder.onstop = () => {
         this._recorders.delete(recorder);
         const mimeType = recorder.mimeType || options.mimeType || 'video/webm';
         const blob = new Blob(chunks, { type: mimeType });
         const url = URL.createObjectURL(blob);
         if (this._destroyed) {
            try { URL.revokeObjectURL(url); } catch { /* noop */ }
         } else {
            this._objectUrls.add(url);
         }
         const result = {
            blob,
            url,
            mimeType,
            durationMs: Math.max(0, Date.now() - startedAt),
            revoke: () => this.revokeUrl(url),
         };
         options.onStop?.(result);
         resolveStop?.(result);
      };

      this._recorders.add(recorder);
      recorder.start(options.timeslice || undefined);

      return {
         get state() { return recorder.state; },
         pause: () => { if (recorder.state === 'recording') recorder.pause(); },
         resume: () => { if (recorder.state === 'paused') recorder.resume(); },
         stop: () => {
            if (recorder.state !== 'inactive') recorder.stop();
            return stoppedPromise;
         },
      };
   }

   // ── Audio Volume Level Monitor ─────────────────────────────────

   monitorVolume(stream, callback) {
      const AudioCtx = typeof AudioContext === 'function' ? AudioContext : (typeof webkitAudioContext === 'function' ? webkitAudioContext : null);
      if (!AudioCtx || !stream || typeof callback !== 'function') {
         return { stop: () => {} };
      }

      const ctx = new AudioCtx();
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
         ctx.resume().catch(() => {});
      }
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      let rafId = null;
      let stopped = false;

      const tick = () => {
         if (stopped || this._destroyed) return;
         analyser.getByteTimeDomainData(data);
         let sum = 0;
         for (let i = 0; i < data.length; i++) {
            const norm = (data[i] - 128) / 128;
            sum += norm * norm;
         }
         const rms = Math.sqrt(sum / data.length);
         callback(Math.min(1, Number((rms * 2.4).toFixed(3))));
         rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);

      const stop = () => {
         if (stopped) return;
         stopped = true;
         if (rafId !== null) cancelAnimationFrame(rafId);
         try { source.disconnect(); } catch { /* noop */ }
         try { ctx.close(); } catch { /* noop */ }
         this._monitors.delete(stop);
      };

      this._monitors.add(stop);
      return { stop };
   }

   beforeDestroy() {
      this._destroyed = true;
      this.stopAll();
   }
}
