import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function hydrateState(savedJson, defaults) {
    try {
        const parsed = JSON.parse(savedJson);
        if (!parsed || typeof parsed !== 'object') return { ...defaults };
        return { ...defaults, ...parsed };
    } catch {
        return { ...defaults };
    }
}

describe('State Hydration', () => {
    it('merges valid persisted JSON over defaults and falls back on corrupt data', () => {
        const defaults = { theme: 'light', refreshMs: 1000 };
        assert.deepEqual(hydrateState('{"theme":"dark"}', defaults), { theme: 'dark', refreshMs: 1000 });
        assert.deepEqual(hydrateState('{corrupt', defaults), defaults);
    });
});