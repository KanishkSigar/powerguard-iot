import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function selectTransportMode({ wsFailures, maxWsFailures = 3 }) {
    return wsFailures >= maxWsFailures ? 'http_polling' : 'websocket';
}

describe('WebSocket Polling Fallback', () => {
    it('switches to HTTP polling after consecutive WebSocket failures', () => {
        assert.equal(selectTransportMode({ wsFailures: 1 }), 'websocket');
        assert.equal(selectTransportMode({ wsFailures: 3 }), 'http_polling');
    });
});