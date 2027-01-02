import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function runRequestInterceptors(initialConfig, interceptors) {
    return interceptors.reduce((cfg, fn) => fn(cfg), { ...initialConfig });
}

describe('API Interceptors Pipeline', () => {
    it('executes request interceptors sequentially in registration order', () => {
        const trace = [];
        const addRequestId = (cfg) => {
            trace.push('requestId');
            return { ...cfg, headers: { ...cfg.headers, 'X-Request-ID': 'req-1' } };
        };
        const addLocale = (cfg) => {
            trace.push('locale');
            return { ...cfg, headers: { ...cfg.headers, 'Accept-Language': 'en-IN' } };
        };

        const result = runRequestInterceptors({ url: '/v1/readings', headers: {} }, [addRequestId, addLocale]);
        assert.deepEqual(trace, ['requestId', 'locale']);
        assert.equal(result.headers['X-Request-ID'], 'req-1');
        assert.equal(result.headers['Accept-Language'], 'en-IN');
    });
});