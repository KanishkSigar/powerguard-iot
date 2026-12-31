import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function getChannelColor(channelIndex) {
    const palette = ['#0f766e', '#2563eb', '#d97706', '#dc2626', '#7c3aed'];
    return palette[Math.abs(channelIndex) % palette.length];
}

function getLoadSeverityColor(loadPct) {
    if (loadPct >= 85) return '#ef4444';
    if (loadPct >= 65) return '#f59e0b';
    return '#10b981';
}

describe('Color Generator Utility', () => {
    it('assigns deterministic palette colors across channels', () => {
        assert.equal(getChannelColor(0), '#0f766e');
        assert.equal(getChannelColor(5), '#0f766e');
        assert.match(getChannelColor(2), /^#[0-9a-f]{6}$/i);
    });

    it('returns semantic colors based on load threshold', () => {
        assert.equal(getLoadSeverityColor(40), '#10b981');
        assert.equal(getLoadSeverityColor(75), '#f59e0b');
        assert.equal(getLoadSeverityColor(92), '#ef4444');
    });
});