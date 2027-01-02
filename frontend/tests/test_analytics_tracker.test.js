import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

class AnalyticsTracker {
    constructor(batchSize = 3) {
        this.batchSize = batchSize;
        this.queue = [];
        this.flushed = [];
    }
    track(eventName, props = {}) {
        const sanitized = { ...props };
        delete sanitized.email;
        delete sanitized.token;
        this.queue.push({ event: eventName, props: sanitized });
        if (this.queue.length >= this.batchSize) this.flush();
    }
    flush() {
        if (this.queue.length === 0) return;
        this.flushed.push([...this.queue]);
        this.queue = [];
    }
}

describe('Analytics Tracker', () => {
    it('strips sensitive fields and flushes automatically at batch size', () => {
        const tracker = new AnalyticsTracker(2);
        tracker.track('view_dashboard', { email: 'user@example.com', page: 'realtime' });
        assert.equal(tracker.queue.length, 1);
        assert.equal(tracker.queue[0].props.email, undefined);

        tracker.track('export_csv', { device: 'DEV-01' });
        assert.equal(tracker.queue.length, 0);
        assert.equal(tracker.flushed.length, 1);
        assert.equal(tracker.flushed[0].length, 2);
    });
});