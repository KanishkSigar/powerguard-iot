import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function relativeLuminance(hex) {
    const clean = hex.replace('#', '');
    const rgb = [0, 2, 4].map((i) => {
        const c = parseInt(clean.slice(i, i + 2), 16) / 255;
        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function contrastRatio(hexA, hexB) {
    const l1 = relativeLuminance(hexA);
    const l2 = relativeLuminance(hexB);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

describe('Accessibility Contrast Checker', () => {
    it('meets WCAG AA 4.5:1 ratio for PowerGuard primary text on card surface', () => {
        const ratio = contrastRatio('#1e293b', '#ffffff');
        assert.ok(ratio >= 4.5, `Expected >= 4.5, got ${ratio}`);
    });

    it('detects insufficient contrast on muted colors', () => {
        const ratio = contrastRatio('#cbd5e1', '#ffffff');
        assert.ok(ratio < 4.5);
    });
});