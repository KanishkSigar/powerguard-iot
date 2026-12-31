import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function isValidMacAddress(mac) {
    return /^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$/.test(mac);
}

function isValidTariffRate(rate) {
    return typeof rate === 'number' && Number.isFinite(rate) && rate >= 0 && rate <= 100;
}

describe('Validators Utility', () => {
    it('validates hardware MAC addresses', () => {
        assert.equal(isValidMacAddress('24:6F:28:B2:3C:44'), true);
        assert.equal(isValidMacAddress('invalid-mac'), false);
    });

    it('validates electricity tariff rates', () => {
        assert.equal(isValidTariffRate(6.5), true);
        assert.equal(isValidTariffRate(-1), false);
    });
});