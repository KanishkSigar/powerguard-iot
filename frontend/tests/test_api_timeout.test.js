import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

async function withTimeout(promise, timeoutMs) {
    let timerId;
    const timeoutPromise = new Promise((_, reject) => {
        timerId = setTimeout(() => reject(new Error(`Request timed out after ${timeoutMs}ms`)), timeoutMs);
    });
    try {
        return await Promise.race([promise, timeoutPromise]);
    } finally {
        clearTimeout(timerId);
    }
}

describe('API Request Timeout Guard', () => {
    it('resolves promptly when request completes before deadline', async () => {
        const result = await withTimeout(Promise.resolve({ status: 'ok' }), 200);
        assert.deepEqual(result, { status: 'ok' });
    });

    it('rejects when promise exceeds timeout threshold', async () => {
        const neverResolves = new Promise(() => {});
        await assert.rejects(() => withTimeout(neverResolves, 15), /timed out after 15ms/);
    });
});