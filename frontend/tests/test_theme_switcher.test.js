import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function applyTheme(rootAttrs, themeName) {
    const next = themeName === 'dark' ? 'dark' : 'light';
    rootAttrs['data-theme'] = next;
    return next;
}

describe('Theme Switcher', () => {
    it('toggles data-theme attribute cleanly between light and dark', () => {
        const root = {};
        assert.equal(applyTheme(root, 'dark'), 'dark');
        assert.equal(root['data-theme'], 'dark');
        assert.equal(applyTheme(root, 'light'), 'light');
        assert.equal(root['data-theme'], 'light');
    });
});