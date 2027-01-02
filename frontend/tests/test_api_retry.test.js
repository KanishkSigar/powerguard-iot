import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function isRetryableStatus(status) {
    return status === 429 || (status >= 500 && status <= 504);
}

async function fetchWithRetry(fn, maxAttempts = 3) {
    let lastError;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        const res = await fn(attempt);
        if (res.ok || !isRetryableStatus(res.status) || attempt === maxAttempts) {
            return res;
        }
        lastError = res;
    }
    return lastError;
}

describe('API Retry Strategy', () => {
    it('retries transient 503 responses and succeeds on recovery', async () => {
        let calls = 0;
        const res = await fetchWithRetry(async () => {
            calls += 1;
            return calls < 3 ? { ok: false, status: 503 } : { ok: true, status: 200 };
        }, 3);
        assert.equal(calls, 3);
        assert.equal(res.status, 200);
    });

    it('does not retry client 404 errors', async () => {
        let calls = 0;
        const res = await fetchWithRetry(async () => {
            calls += 1;
            return { ok: false, status: 404 };
        }, 3);
        assert.equal(calls, 1);
        assert.equal(res.status, 404);
    });
});