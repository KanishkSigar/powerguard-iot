import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function formatInr(amount) {
    const num = Number(amount || 0);
    return `₹${num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function computeEstimatedCost(kwh, ratePerKwh = 6.5) {
    return Math.max(0, Number((kwh * ratePerKwh).toFixed(2)));
}

describe('Currency Formatter Utility', () => {
    it('formats Indian Rupee amounts with two decimals', () => {
        assert.equal(formatInr(1250.5), '₹1,250.50');
        assert.equal(formatInr(0), '₹0.00');
    });

    it('calculates tariff cost safely', () => {
        assert.equal(computeEstimatedCost(10, 6.5), 65);
        assert.equal(computeEstimatedCost(-5, 6.5), 0);
    });
});