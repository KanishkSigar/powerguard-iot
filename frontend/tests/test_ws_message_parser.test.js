import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function parseWsFrame(raw) {
    const msg = JSON.parse(raw);
    if (!msg.type) throw new Error('Missing message type');
    return { type: msg.type, payload: msg.data ?? {} };
}

describe('WebSocket Message Parser', () => {
    it('parses valid telemetry frames and rejects malformed packets', () => {
        const parsed = parseWsFrame('{"type":"reading","data":{"power_w":1420}}');
        assert.equal(parsed.type, 'reading');
        assert.equal(parsed.payload.power_w, 1420);
        assert.throws(() => parseWsFrame('{"data":{}}'), /Missing message type/);
    });
});