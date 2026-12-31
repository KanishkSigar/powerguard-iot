import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function isHeartbeatStale(lastPongMs, nowMs, timeoutMs = 15000) {
    return (nowMs - lastPongMs) > timeoutMs;
}

describe('WebSocket Heartbeat Monitor', () => {
    it('detects stale heartbeat timestamps past timeout threshold', () => {
        assert.equal(isHeartbeatStale(10000, 20000, 15000), false);
        assert.equal(isHeartbeatStale(10000, 26000, 15000), true);
    });
});