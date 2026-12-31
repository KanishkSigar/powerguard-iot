import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function selectTotalActivePower(state) {
    return Object.values(state.channels || {}).reduce((sum, ch) => sum + (ch.power_watts || 0), 0);
}

function selectActiveAlertCount(state) {
    return (state.alerts || []).filter((a) => !a.acknowledged).length;
}

describe('State Getters Selectors', () => {
    it('aggregates total active power and unacknowledged alert count', () => {
        const state = {
            channels: { main: { power_watts: 1200 }, hvac: { power_watts: 850 } },
            alerts: [{ id: 1, acknowledged: false }, { id: 2, acknowledged: true }],
        };
        assert.equal(selectTotalActivePower(state), 2050);
        assert.equal(selectActiveAlertCount(state), 1);
    });
});