import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

class ErrorBoundary {
    constructor(fallbackRenderer) {
        this.fallbackRenderer = fallbackRenderer;
        this.hasError = false;
        this.lastError = null;
    }
    renderChild(renderFn) {
        try {
            this.hasError = false;
            this.lastError = null;
            return renderFn();
        } catch (err) {
            this.hasError = true;
            this.lastError = err;
            return this.fallbackRenderer(err);
        }
    }
    reset() {
        this.hasError = false;
        this.lastError = null;
    }
}

describe('Error Boundary', () => {
    it('renders fallback UI when child throws and supports reset', () => {
        const boundary = new ErrorBoundary((err) => `Fallback: ${err.message}`);
        const output = boundary.renderChild(() => { throw new Error('Chart NaN'); });
        assert.equal(boundary.hasError, true);
        assert.equal(output, 'Fallback: Chart NaN');

        boundary.reset();
        assert.equal(boundary.hasError, false);
        assert.equal(boundary.renderChild(() => 'OK'), 'OK');
    });
});