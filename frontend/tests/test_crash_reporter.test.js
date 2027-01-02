import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

class CrashReporter {
    constructor() {
        this.seenSignatures = new Set();
        this.reports = [];
    }
    capture(error, component = 'unknown') {
        const message = error instanceof Error ? error.message : String(error);
        const signature = `${component}:${message}`;
        if (this.seenSignatures.has(signature)) return false;
        this.seenSignatures.add(signature);
        this.reports.push({ component, message });
        return true;
    }
}

describe('Crash Reporter', () => {
    it('captures unique component crashes and deduplicates repeats', () => {
        const reporter = new CrashReporter();
        assert.equal(reporter.capture(new Error('WebSocket parse error'), 'TelemetryFeed'), true);
        assert.equal(reporter.capture(new Error('WebSocket parse error'), 'TelemetryFeed'), false);
        assert.equal(reporter.reports.length, 1);
        assert.equal(reporter.reports[0].component, 'TelemetryFeed');
    });
});