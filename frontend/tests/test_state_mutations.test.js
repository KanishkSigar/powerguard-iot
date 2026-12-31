import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function upsertDeviceReading(state, deviceId, reading) {
    return {
        ...state,
        readings: { ...state.readings, [deviceId]: reading },
    };
}

describe('State Mutations', () => {
    it('immutably updates device reading map', () => {
        const initial = { readings: { D1: { power_w: 500 } } };
        const next = upsertDeviceReading(initial, 'D2', { power_w: 900 });
        assert.equal(initial.readings.D2, undefined);
        assert.equal(next.readings.D2.power_w, 900);
        assert.equal(next.readings.D1.power_w, 500);
    });
});