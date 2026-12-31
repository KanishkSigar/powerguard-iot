import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
class MockNode {}
class MockElement extends MockNode {
    constructor(tag) {
        super();
        this.tagName = tag.toUpperCase();
        this.children = [];
        this.attrs = {};
        this.style = {};
        this.className = '';
        this.textContent = '';
        this.hidden = false;
        this.disabled = false;
        this.listeners = {};
    }
    set innerHTML(val) { if (val === '') this.children = []; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return this.attrs[k]; }
    appendChild(child) { this.children.push(child); return child; }
    addEventListener(ev, fn) { (this.listeners[ev] ||= []).push(fn); }
}
function setupMockDom() {
    globalThis.Node = MockNode;
    globalThis.document = { createElement: (tag) => new MockElement(tag) };
}
setupMockDom();
const { Spinner } = await import('../js/components/Spinner.js');

describe('Spinner UI Component', () => {
    it('renders status role, size class, and screen-reader label', () => {
        const spinner = new Spinner({ size: 'lg', label: 'Fetching telemetry...' });
        assert.equal(spinner.element.getAttribute('role'), 'status');
        assert.equal(spinner.element.className, 'pg-spinner pg-spinner-lg');
        assert.equal(spinner.element.getAttribute('aria-label'), 'Fetching telemetry...');
        assert.equal(spinner.element.children[0].textContent, 'Fetching telemetry...');
    });
});