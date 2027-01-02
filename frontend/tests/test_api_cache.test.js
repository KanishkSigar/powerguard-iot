import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

class ResponseCache {
    constructor(ttlMs = 5000) {
        this.ttlMs = ttlMs;
        this.entries = new Map();
    }
    set(key, data, nowMs = Date.now()) {
        this.entries.set(key, { data, expiresAt: nowMs + this.ttlMs });
    }
    get(key, nowMs = Date.now()) {
        const hit = this.entries.get(key);
        if (!hit) return null;
        if (nowMs > hit.expiresAt) {
            this.entries.delete(key);
            return null;
        }
        return hit.data;
    }
    invalidatePrefix(prefix) {
        for (const k of this.entries.keys()) {
            if (k.startsWith(prefix)) this.entries.delete(k);
        }
    }
}

describe('API Response Cache', () => {
    it('returns cached responses before TTL and evicts after expiration', () => {
        const cache = new ResponseCache(1000);
        cache.set('/v1/devices', { total: 2 }, 1000);
        assert.deepEqual(cache.get('/v1/devices', 1500), { total: 2 });
        assert.equal(cache.get('/v1/devices', 2500), null);
    });

    it('invalidates cached entries matching a prefix', () => {
        const cache = new ResponseCache(5000);
        cache.set('/v1/alerts/1', { id: 1 }, 1000);
        cache.set('/v1/devices', { total: 1 }, 1000);
        cache.invalidatePrefix('/v1/alerts');
        assert.equal(cache.get('/v1/alerts/1', 1100), null);
        assert.deepEqual(cache.get('/v1/devices', 1100), { total: 1 });
    });
});