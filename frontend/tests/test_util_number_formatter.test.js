import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function formatPower(watts) {
    const abs = Math.abs(watts);
    if (abs >= 1000) return `${(watts / 1000).toFixed(2)} kW`;
    return `${watts.toFixed(1)} W`;
}

function clampPercentage(val) {
    return Math.min(100, Math.max(0, Math.round(val)));
}

describe('Number Formatter Utility', () => {
    it('auto-scales watts to kW above 1000W', () => {
        assert.equal(formatPower(450), '450.0 W');
        assert.equal(formatPower(2450), '2.45 kW');
    });

    it('clamps percentage values within [0, 100]', () => {
        assert.equal(clampPercentage(-10), 0);
        assert.equal(clampPercentage(135), 100);
        assert.equal(clampPercentage(64.6), 65);
    });
});