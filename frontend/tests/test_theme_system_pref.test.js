import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function resolveEffectiveTheme({ savedTheme, systemPrefersDark }) {
    if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme;
    return systemPrefersDark ? 'dark' : 'light';
}

describe('Theme System Preference', () => {
    it('uses explicit saved theme over OS preference and falls back to OS dark mode', () => {
        assert.equal(resolveEffectiveTheme({ savedTheme: 'light', systemPrefersDark: true }), 'light');
        assert.equal(resolveEffectiveTheme({ savedTheme: null, systemPrefersDark: true }), 'dark');
        assert.equal(resolveEffectiveTheme({ savedTheme: null, systemPrefersDark: false }), 'light');
    });
});