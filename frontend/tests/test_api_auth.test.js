import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function attachAuthHeader(headers, token) {
    if (!token) return { ...headers };
    return { ...headers, Authorization: `Bearer ${token}` };
}

function shouldClearSession(statusCode) {
    return statusCode === 401;
}

describe('API Auth Header Helper', () => {
    it('attaches Bearer token when present and skips when empty', () => {
        assert.deepEqual(attachAuthHeader({ Accept: 'application/json' }, 'jwt_123'), {
            Accept: 'application/json',
            Authorization: 'Bearer jwt_123',
        });
        assert.deepEqual(attachAuthHeader({ Accept: 'application/json' }, null), {
            Accept: 'application/json',
        });
    });

    it('flags 401 Unauthorized responses for session clearance', () => {
        assert.equal(shouldClearSession(401), true);
        assert.equal(shouldClearSession(403), false);
    });
});