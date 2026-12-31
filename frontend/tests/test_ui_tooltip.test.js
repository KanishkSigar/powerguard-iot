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
const { Tooltip } = await import('../js/components/Tooltip.js');

describe('Tooltip UI Component', () => {
    it('shows and hides tooltip text with placement class', () => {
        const tip = new Tooltip({ text: 'RMS Voltage', placement: 'bottom' });
        assert.equal(tip.element.getAttribute('role'), 'tooltip');
        assert.equal(tip.element.hidden, true);
        tip.show('Updated hint');
        assert.equal(tip.element.hidden, false);
        assert.equal(tip.element.className, 'pg-tooltip pg-tooltip-bottom');
        assert.equal(tip.element.textContent, 'Updated hint');
        tip.hide();
        assert.equal(tip.element.hidden, true);
    });
});