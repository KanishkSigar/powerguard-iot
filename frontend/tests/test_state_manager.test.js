import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

class Store {
    constructor(initialState = {}) {
        this.state = { ...initialState };
        this.listeners = new Set();
    }
    subscribe(fn) {
        this.listeners.add(fn);
        return () => this.listeners.delete(fn);
    }
    setState(patch) {
        this.state = { ...this.state, ...patch };
        this.listeners.forEach((fn) => fn(this.state));
    }
}

describe('State Manager Store', () => {
    it('notifies subscribers on state updates and supports unsubscribe', () => {
        const store = new Store({ selectedChannel: 'main' });
        let observed = null;
        const unsub = store.subscribe((s) => { observed = s.selectedChannel; });
        store.setState({ selectedChannel: 'phase_a' });
        assert.equal(observed, 'phase_a');
        unsub();
        store.setState({ selectedChannel: 'phase_b' });
        assert.equal(observed, 'phase_a');
    });
});