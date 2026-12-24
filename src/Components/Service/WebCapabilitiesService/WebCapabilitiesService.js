// WebCapabilitiesService — unified access to modern mobile & PWA browser APIs:
// install prompt (beforeinstallprompt), Web Share with clipboard fallback,
// Screen Wake Lock with visibility re-acquire, and haptic vibration presets.

const HAPTIC_PRESETS = {
   light: 10,
   medium: 25,
   heavy: 45,
   success: [12, 40, 20],
   warning: [30, 50, 30],
   error: [50, 40, 50, 40, 50],
};

function isStandaloneMode() {
   if (typeof window === 'undefined') return false;
   if (window.matchMedia?.('(display-mode: standalone)')?.matches) return true;
   if (typeof navigator !== 'undefined' && navigator.standalone === true) return true;
   return false;
}

export default class WebCapabilitiesService {
   static props = {
      reacquireWakeLock: { type: 'boolean', default: true },
      onInstallAvailable: { type: 'function', default: null },
      onInstalled: { type: 'function', default: null },
   };

   constructor(props = {}) {
      slice.controller.setComponentProps(this, props);

      this._deferredPrompt = null;
      this._installed = isStandaloneMode();
      this._wakeLock = null;
      this._wantWakeLock = false;
      this._installedListeners = false;
      this._destroyed = false;

      this._boundBeforeInstall = this._handleBeforeInstall.bind(this);
      this._boundAppInstalled = this._handleAppInstalled.bind(this);
      this._boundVisibility = this._handleVisibilityChange.bind(this);
   }

   async init() {
      if (this._destroyed || this._installedListeners) return;
      this._installedListeners = true;

      if (typeof window !== 'undefined') {
         window.addEventListener('beforeinstallprompt', this._boundBeforeInstall);
         window.addEventListener('appinstalled', this._boundAppInstalled);
      }
      if (typeof document !== 'undefined') {
         document.addEventListener('visibilitychange', this._boundVisibility);
      }
   }

   beforeDestroy() {
      this._destroyed = true;
      this._wantWakeLock = false;
      this._deferredPrompt = null;

      if (this._installedListeners) {
         this._installedListeners = false;
         if (typeof window !== 'undefined') {
            window.removeEventListener('beforeinstallprompt', this._boundBeforeInstall);
            window.removeEventListener('appinstalled', this._boundAppInstalled);
         }
         if (typeof document !== 'undefined') {
            document.removeEventListener('visibilitychange', this._boundVisibility);
         }
      }

      if (this._wakeLock) {
         const lock = this._wakeLock;
         this._wakeLock = null;
         try {
            lock.release?.()?.catch?.(() => {});
         } catch {
            // Ignore release errors during teardown.
         }
      }
   }

   // ------------------------------------------------------------------ getters

   get canInstall() {
      return Boolean(this._deferredPrompt) && !this._installed;
   }

   get installed() {
      return this._installed;
   }

   get wakeLockActive() {
      return Boolean(this._wakeLock && !this._wakeLock.released);
   }

   // ------------------------------------------------------------------ public

   /**
    * Inspect which modern browser capabilities are available in the current environment.
    */
   getCapabilities() {
      const nav = typeof navigator !== 'undefined' ? navigator : null;
      return {
         share: typeof nav?.share === 'function',
         clipboard: typeof nav?.clipboard?.writeText === 'function',
         wakeLock: typeof nav?.wakeLock?.request === 'function',
         vibrate: typeof nav?.vibrate === 'function',
         installPrompt: this.canInstall,
         standalone: isStandaloneMode(),
         notifications: typeof Notification !== 'undefined',
      };
   }

   /**
    * Trigger the captured PWA install prompt (`beforeinstallprompt`).
    * @returns {Promise<{ supported: boolean, outcome: 'accepted' | 'dismissed' | 'unavailable' }>}
    */
   async promptInstall() {
      if (!this._deferredPrompt || this._destroyed) {
         return { supported: false, outcome: 'unavailable' };
      }

      const promptEvent = this._deferredPrompt;
      this._deferredPrompt = null;

      try {
         await promptEvent.prompt();
         const choice = await promptEvent.userChoice;
         const outcome = choice?.outcome === 'accepted' ? 'accepted' : 'dismissed';
         if (outcome === 'accepted') {
            this._installed = true;
         }
         return { supported: true, outcome };
      } catch {
         return { supported: true, outcome: 'dismissed' };
      }
   }

   /**
    * Share content via the native Web Share API, falling back to copying to the
    * clipboard when Web Share is unavailable.
    *
    * @param {{ title?: string, text?: string, url?: string, files?: File[] }} payload
    * @returns {Promise<{ ok: boolean, method: 'web-share' | 'clipboard' | 'none', cancelled?: boolean }>}
    */
   async share(payload = {}) {
      if (this._destroyed) return { ok: false, method: 'none' };
      const data = payload && typeof payload === 'object' ? payload : {};
      const nav = typeof navigator !== 'undefined' ? navigator : null;

      if (typeof nav?.share === 'function') {
         try {
            const sharePayload = {};
            if (data.title) sharePayload.title = String(data.title);
            if (data.text) sharePayload.text = String(data.text);
            if (data.url) sharePayload.url = String(data.url);
            if (Array.isArray(data.files) && data.files.length > 0) {
               if (typeof nav.canShare === 'function' && nav.canShare({ files: data.files })) {
                  sharePayload.files = data.files;
               }
            }
            await nav.share(sharePayload);
            return { ok: true, method: 'web-share' };
         } catch (err) {
            if (err && err.name === 'AbortError') {
               return { ok: false, method: 'web-share', cancelled: true };
            }
            // Fall through to clipboard fallback on unsupported/permission errors.
         }
      }

      const fallbackText = data.url || data.text || data.title || '';
      if (fallbackText) {
         const copied = await this.copyText(fallbackText);
         if (copied) return { ok: true, method: 'clipboard' };
      }
      return { ok: false, method: 'none' };
   }

   /**
    * Copy text to the clipboard using Clipboard API with a legacy fallback.
    * @param {string} text
    * @returns {Promise<boolean>}
    */
   async copyText(text) {
      if (this._destroyed || text === undefined || text === null) return false;
      const value = String(text);

      try {
         if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(value);
            return true;
         }
      } catch {
         // Fall through to execCommand fallback.
      }

      if (typeof document === 'undefined') return false;
      try {
         const ta = document.createElement('textarea');
         ta.value = value;
         ta.setAttribute('readonly', '');
         ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0;';
         document.body.appendChild(ta);
         ta.select();
         const ok = document.execCommand('copy');
         ta.remove();
         return Boolean(ok);
      } catch {
         return false;
      }
   }

   /**
    * Request or release a Screen Wake Lock to prevent the screen from dimming.
    * @param {boolean} [enable=true]
    * @returns {Promise<boolean>}
    */
   async keepAwake(enable = true) {
      if (!enable) {
         await this.releaseWakeLock();
         return false;
      }
      if (this._destroyed) return false;

      this._wantWakeLock = true;
      if (this.wakeLockActive) return true;

      if (typeof navigator === 'undefined' || typeof navigator.wakeLock?.request !== 'function') {
         return false;
      }

      try {
         const sentinel = await navigator.wakeLock.request('screen');
         if (this._destroyed || !this._wantWakeLock) {
            sentinel.release?.().catch?.(() => {});
            return false;
         }
         this._wakeLock = sentinel;
         sentinel.addEventListener?.('release', () => {
            if (this._wakeLock === sentinel) {
               this._wakeLock = null;
            }
         });
         return true;
      } catch {
         return false;
      }
   }

   /**
    * Release any active Screen Wake Lock and disable automatic re-acquisition.
    */
   async releaseWakeLock() {
      this._wantWakeLock = false;
      if (!this._wakeLock) return;
      const sentinel = this._wakeLock;
      this._wakeLock = null;
      try {
         await sentinel.release?.();
      } catch {
         // Ignore already-released sentinel errors.
      }
   }

   /**
    * Trigger tactile feedback via the Vibration API.
    * @param {'light'|'medium'|'heavy'|'success'|'warning'|'error'|number|number[]} [pattern='light']
    * @returns {boolean}
    */
   haptic(pattern = 'light') {
      if (this._destroyed) return false;
      if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') {
         return false;
      }
      const resolved = typeof pattern === 'string'
         ? (HAPTIC_PRESETS[pattern] ?? HAPTIC_PRESETS.light)
         : pattern;
      try {
         return Boolean(navigator.vibrate(resolved));
      } catch {
         return false;
      }
   }

   // ---------------------------------------------------------------- internals

   _handleBeforeInstall(event) {
      if (this._destroyed) return;
      event.preventDefault?.();
      this._deferredPrompt = event;
      slice.events?.emit?.('pwa:install-available', { canInstall: true });
      if (typeof this.onInstallAvailable === 'function') {
         try {
            this.onInstallAvailable(event);
         } catch (err) {
            slice.logger?.logError?.('WebCapabilitiesService', 'Error in onInstallAvailable', err);
         }
      }
   }

   _handleAppInstalled() {
      if (this._destroyed) return;
      this._installed = true;
      this._deferredPrompt = null;
      slice.events?.emit?.('pwa:installed', { installed: true });
      if (typeof this.onInstalled === 'function') {
         try {
            this.onInstalled();
         } catch (err) {
            slice.logger?.logError?.('WebCapabilitiesService', 'Error in onInstalled', err);
         }
      }
   }

   _handleVisibilityChange() {
      if (this._destroyed || !this.reacquireWakeLock || !this._wantWakeLock) return;
      if (document.visibilityState === 'visible' && !this.wakeLockActive) {
         this.keepAwake(true);
      }
   }
}
