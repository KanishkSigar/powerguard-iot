import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function persistPreferences(storage, key, state) {
    const allowed = { theme: state.theme, currency: state.currency };
    storage.setItem(key, JSON.stringify(allowed));
}

describe('State Persistence', () => {
    it('serializes only allowlisted preference keys to storage', () => {
        const mem = new Map();
        const storage = { setItem: (k, v) => mem.set(k, v) };
        persistPreferences(storage, 'pg_prefs', { theme: 'dark', currency: 'INR', transientToken: 'secret' });
        const saved = JSON.parse(mem.get('pg_prefs'));
        assert.deepEqual(saved, { theme: 'dark', currency: 'INR' });
        assert.equal(saved.transientToken, undefined);
    });
});