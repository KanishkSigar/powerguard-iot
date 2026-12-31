import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function computeReconnectDelayMs(attempt, baseMs = 1000, maxMs = 30000) {
    return Math.min(maxMs, baseMs * (2 ** Math.max(0, attempt)));
}

describe('WebSocket Reconnect Strategy', () => {
    it('calculates capped exponential backoff delays', () => {
        assert.equal(computeReconnectDelayMs(0), 1000);
        assert.equal(computeReconnectDelayMs(2), 4000);
        assert.equal(computeReconnectDelayMs(8), 30000);
    });
});