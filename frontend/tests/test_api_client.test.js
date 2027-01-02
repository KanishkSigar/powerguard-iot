import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function buildApiUrl(baseUrl, endpoint, params = {}) {
    const cleanBase = baseUrl.replace(/\/+$/, '');
    const cleanPath = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    const qs = new URLSearchParams(
        Object.entries(params).filter(([, v]) => v !== undefined && v !== null)
    ).toString();
    return qs ? `${cleanBase}${cleanPath}?${qs}` : `${cleanBase}${cleanPath}`;
}

describe('API Client URL Builder', () => {
    it('normalizes slashes and appends filtered query parameters', () => {
        const url = buildApiUrl('http://localhost:8000/', 'api/realtime', {
            device_id: 'ESP32_01',
            empty: null,
        });
        assert.equal(url, 'http://localhost:8000/api/realtime?device_id=ESP32_01');
    });

    it('omits query string when no params are provided', () => {
        assert.equal(buildApiUrl('http://localhost:8000', '/health'), 'http://localhost:8000/health');
    });
});