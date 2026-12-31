import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function buildWsUrl(protocol, host, path = '/api/ws') {
    const wsProto = protocol === 'https:' ? 'wss:' : 'ws:';
    return `${wsProto}//${host}${path}`;
}

describe('WebSocket Connection Helper', () => {
    it('upgrades HTTP/HTTPS origin protocols to ws/wss', () => {
        assert.equal(buildWsUrl('http:', 'localhost:8000'), 'ws://localhost:8000/api/ws');
        assert.equal(buildWsUrl('https:', 'powerguard.iot'), 'wss://powerguard.iot/api/ws');
    });
});