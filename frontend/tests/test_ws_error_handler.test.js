import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function classifyWsCloseCode(code) {
    if (code === 1000) return { recoverable: false, reason: 'Normal closure' };
    if (code === 1006 || code === 1011) return { recoverable: true, reason: 'Abnormal drop' };
    return { recoverable: true, reason: `Code ${code}` };
}

describe('WebSocket Error Handler', () => {
    it('distinguishes clean closure from recoverable socket drops', () => {
        assert.deepEqual(classifyWsCloseCode(1000), { recoverable: false, reason: 'Normal closure' });
        assert.deepEqual(classifyWsCloseCode(1006), { recoverable: true, reason: 'Abnormal drop' });
    });
});