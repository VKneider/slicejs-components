// Cross-tab messaging and Slice context synchronization service.
// Uses native BroadcastChannel when available, falling back to localStorage
// `storage` events for environments without BroadcastChannel.

export default class BroadcastService {
   static props = {
      channel: { type: 'string', default: 'slice-app' },
      context: { type: 'string', default: '' },
      contextKeys: { type: 'array', default: [] },
      storageKeyPrefix: { type: 'string', default: 'slice:broadcast:' },
   };

   constructor(props = {}) {
      this._channelName = 'slice-app';
      this._contextName = '';
      this._contextKeys = [];
      this._storagePrefix = 'slice:broadcast:';

      this._tabId = `tab-${Math.random().toString(36).slice(2, 10)}-${Date.now().toString(36)}`;
      this._bc = null;
      this._transport = 'none';
      this._listeners = new Map();
      this._contextUnsubs = [];
      this._applyingRemote = new Set();
      this._destroyed = false;

      this._onChannelMessage = this._onChannelMessage.bind(this);
      this._onStorage = this._onStorage.bind(this);

      slice.controller.setComponentProps(this, props || {});
      this._openTransport();
      if (this._contextName) {
         this.syncContext(this._contextName, this._contextKeys);
      }
   }

   // ── Props ──────────────────────────────────────────────────────

   get channel() { return this._channelName; }
   set channel(value) {
      const next = typeof value === 'string' && value.trim() ? value.trim() : 'slice-app';
      if (next === this._channelName) return;
      this._channelName = next;
      if (this._bc || this._transport === 'storage') {
         this._closeTransport();
         this._openTransport();
      }
   }

   get context() { return this._contextName; }
   set context(value) {
      this._contextName = typeof value === 'string' ? value.trim() : '';
   }

   get contextKeys() { return [...this._contextKeys]; }
   set contextKeys(value) {
      this._contextKeys = Array.isArray(value)
         ? value.filter((k) => typeof k === 'string' && k.length > 0)
         : [];
   }

   get storageKeyPrefix() { return this._storagePrefix; }
   set storageKeyPrefix(value) {
      this._storagePrefix = typeof value === 'string' && value ? value : 'slice:broadcast:';
   }

   get tabId() { return this._tabId; }
   get transport() { return this._transport; }

   get listenerCount() {
      let total = 0;
      for (const set of this._listeners.values()) total += set.size;
      return total;
   }

   // ── Transport lifecycle ────────────────────────────────────────

   _storageKey() {
      return `${this._storagePrefix}${this._channelName}`;
   }

   _openTransport() {
      if (this._destroyed) return;
      if (typeof BroadcastChannel === 'function') {
         try {
            this._bc = new BroadcastChannel(this._channelName);
            this._bc.addEventListener('message', this._onChannelMessage);
            this._transport = 'broadcast-channel';
            return;
         } catch {
            this._bc = null;
         }
      }
      if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
         window.addEventListener('storage', this._onStorage);
         this._transport = 'storage';
      } else {
         this._transport = 'none';
      }
   }

   _closeTransport() {
      if (this._bc) {
         try {
            this._bc.removeEventListener('message', this._onChannelMessage);
            this._bc.close();
         } catch { /* already closed */ }
         this._bc = null;
      }
      if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
         window.removeEventListener('storage', this._onStorage);
      }
      this._transport = 'none';
   }

   // ── Public API ─────────────────────────────────────────────────

   post(type, payload = null) {
      if (this._destroyed || typeof type !== 'string' || !type) return false;
      const envelope = {
         type,
         payload,
         senderId: this._tabId,
         channel: this._channelName,
         timestamp: Date.now(),
      };
      if (this._bc) {
         try {
            this._bc.postMessage(envelope);
            return true;
         } catch {
            return false;
         }
      }
      if (this._transport === 'storage') {
         try {
            const key = this._storageKey();
            window.localStorage.setItem(key, JSON.stringify(envelope));
            window.localStorage.removeItem(key);
            return true;
         } catch {
            return false;
         }
      }
      return false;
   }

   on(type, componentOrFn, maybeFn) {
      if (typeof type !== 'string' || !type) return () => {};
      let owner = null;
      let fn = null;
      if (typeof componentOrFn === 'function') {
         fn = componentOrFn;
      } else if (componentOrFn && typeof maybeFn === 'function') {
         owner = componentOrFn;
         fn = maybeFn;
      }
      if (!fn) return () => {};

      if (!this._listeners.has(type)) this._listeners.set(type, new Set());
      const entry = { owner, fn };
      const bucket = this._listeners.get(type);
      bucket.add(entry);

      return () => {
         bucket.delete(entry);
         if (bucket.size === 0) this._listeners.delete(type);
      };
   }

   syncContext(contextName, keys = [], options = {}) {
      if (!contextName || typeof contextName !== 'string') return () => {};
      const keySet = Array.isArray(keys) && keys.length > 0 ? new Set(keys) : null;
      const msgType = `__slice_ctx__:${contextName}`;
      const bidirectional = options?.bidirectional !== false;

      const unsubIncoming = this.on(msgType, (payload) => {
         if (!payload || typeof payload !== 'object') return;
         if (!slice.context || typeof slice.context.has !== 'function') return;
         if (!slice.context.has(contextName)) return;
         const filtered = keySet
            ? Object.fromEntries(Object.entries(payload).filter(([k]) => keySet.has(k)))
            : payload;
         if (Object.keys(filtered).length > 0) {
            this._applyingRemote.add(contextName);
            try {
               slice.context.patch(contextName, filtered);
            } finally {
               this._applyingRemote.delete(contextName);
            }
         }
      });

      let eventSubId = null;
      const eventName = `context:${contextName}`;
      if (bidirectional && slice.events && typeof slice.events.subscribe === 'function') {
         eventSubId = slice.events.subscribe(eventName, (newState, prevState) => {
            if (this._destroyed || this._applyingRemote.has(contextName)) return;
            if (!newState || typeof newState !== 'object') return;
            const prev = prevState && typeof prevState === 'object' ? prevState : {};
            const diff = {};
            const candidateKeys = keySet ? [...keySet] : Object.keys(newState);
            for (const k of candidateKeys) {
               if (k in newState && !Object.is(newState[k], prev[k])) {
                  diff[k] = newState[k];
               }
            }
            if (Object.keys(diff).length > 0) {
               this.post(msgType, diff);
            }
         });
      }

      let disposed = false;
      const unsub = () => {
         if (disposed) return;
         disposed = true;
         unsubIncoming();
         if (eventSubId !== null && slice.events && typeof slice.events.unsubscribe === 'function') {
            try {
               slice.events.unsubscribe(eventName, eventSubId);
            } catch { /* already unsubscribed */ }
            eventSubId = null;
         }
      };

      this._contextUnsubs.push(unsub);
      return unsub;
   }

   broadcastContext(contextName, patch) {
      if (!contextName || !patch || typeof patch !== 'object') return false;
      if (slice.context && typeof slice.context.has === 'function' && slice.context.has(contextName)) {
         this._applyingRemote.add(contextName);
         try {
            slice.context.patch(contextName, patch);
         } finally {
            this._applyingRemote.delete(contextName);
         }
      }
      return this.post(`__slice_ctx__:${contextName}`, patch);
   }

   // ── Dispatch & cleanup ─────────────────────────────────────────

   _onChannelMessage(event) {
      this._dispatchEnvelope(event?.data);
   }

   _onStorage(event) {
      if (!event || event.key !== this._storageKey() || !event.newValue) return;
      try {
         this._dispatchEnvelope(JSON.parse(event.newValue));
      } catch { /* ignore malformed storage writes */ }
   }

   _isOwnerAlive(owner) {
      if (!owner) return true;
      if (owner instanceof Node && !owner.isConnected) return false;
      if (owner.sliceId && slice.controller?.activeComponents && !slice.controller.activeComponents.has(owner.sliceId)) {
         return false;
      }
      return true;
   }

   _dispatchEnvelope(envelope) {
      if (this._destroyed || !envelope || typeof envelope !== 'object') return;
      if (envelope.senderId === this._tabId) return;
      const { type, payload, senderId, timestamp } = envelope;
      if (typeof type !== 'string' || !type) return;

      const meta = { type, senderId, channel: this._channelName, timestamp };
      const targets = [type, '*'];
      for (const key of targets) {
         const bucket = this._listeners.get(key);
         if (!bucket) continue;
         for (const entry of [...bucket]) {
            if (!this._isOwnerAlive(entry.owner)) {
               bucket.delete(entry);
               continue;
            }
            try {
               entry.fn(payload, meta);
            } catch (err) {
               slice.logger?.logError?.('BroadcastService', `Listener for "${type}" threw`, err);
            }
         }
         if (bucket.size === 0) this._listeners.delete(key);
      }
   }

   beforeDestroy() {
      this._destroyed = true;
      this._closeTransport();
      for (const unsub of this._contextUnsubs) {
         try { unsub(); } catch { /* noop */ }
      }
      this._contextUnsubs = [];
      this._listeners.clear();
   }
}
