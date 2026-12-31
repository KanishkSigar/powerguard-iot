import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

async function fetchDashboardAction(fetcher, dispatch) {
    dispatch({ type: 'FETCH_START' });
    try {
        const data = await fetcher();
        dispatch({ type: 'FETCH_SUCCESS', payload: data });
    } catch (err) {
        dispatch({ type: 'FETCH_ERROR', error: err.message });
    }
}

describe('State Async Actions', () => {
    it('dispatches start and success actions on resolved fetch', async () => {
        const events = [];
        await fetchDashboardAction(async () => ({ kwh: 42 }), (act) => events.push(act));
        assert.deepEqual(events, [
            { type: 'FETCH_START' },
            { type: 'FETCH_SUCCESS', payload: { kwh: 42 } },
        ]);
    });

    it('dispatches error action when fetch rejects', async () => {
        const events = [];
        await fetchDashboardAction(async () => { throw new Error('Network down'); }, (act) => events.push(act));
        assert.equal(events[1].type, 'FETCH_ERROR');
        assert.equal(events[1].error, 'Network down');
    });
});