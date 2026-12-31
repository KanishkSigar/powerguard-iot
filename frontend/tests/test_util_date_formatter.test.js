import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function formatUtcTimestamp(isoStr) {
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) throw new Error('Invalid date');
    return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')} ${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}`;
}

function formatDurationSeconds(seconds) {
    const s = Math.max(0, Math.floor(seconds));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    return `${h}h ${m}m`;
}

describe('Date Formatter Utility', () => {
    it('formats ISO timestamps into UTC YYYY-MM-DD HH:mm', () => {
        assert.equal(formatUtcTimestamp('2026-12-31T09:05:00Z'), '2026-12-31 09:05');
        assert.throws(() => formatUtcTimestamp('not-a-date'), /Invalid date/);
    });

    it('formats elapsed uptime durations', () => {
        assert.equal(formatDurationSeconds(3725), '1h 2m');
    });
});