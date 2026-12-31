import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function slugifyDeviceName(name) {
    return String(name).trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function truncateText(text, maxLen = 24) {
    if (text.length <= maxLen) return text;
    return `${text.slice(0, maxLen - 3)}...`;
}

describe('String Helpers Utility', () => {
    it('slugifies device names safely', () => {
        assert.equal(slugifyDeviceName('  Main HVAC Panel #1  '), 'main-hvac-panel-1');
    });

    it('truncates long alert descriptions with ellipsis', () => {
        assert.equal(truncateText('Short text', 20), 'Short text');
        assert.equal(truncateText('Overcurrent warning on Phase A', 15), 'Overcurrent ...');
    });
});