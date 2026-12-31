import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function loadSavedTheme(storage, fallback = 'light') {
    const val = storage.getItem('pg_theme');
    return val === 'dark' || val === 'light' ? val : fallback;
}

describe('Theme Storage', () => {
    it('reads valid saved theme or falls back to default', () => {
        const store = new Map([['pg_theme', 'dark']]);
        assert.equal(loadSavedTheme({ getItem: (k) => store.get(k) }), 'dark');
        assert.equal(loadSavedTheme({ getItem: () => 'invalid' }, 'light'), 'light');
    });
});