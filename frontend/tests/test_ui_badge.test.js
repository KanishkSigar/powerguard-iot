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
        this.classList = {
            toggle: (cls, force) => {
                const set = new Set(this.className.split(/\s+/).filter(Boolean));
                if (force === undefined) set.has(cls) ? set.delete(cls) : set.add(cls);
                else force ? set.add(cls) : set.delete(cls);
                this.className = [...set].join(' ');
            },
        };
    }
    set innerHTML(val) { if (val === '') this.children = []; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return this.attrs[k]; }
    appendChild(child) { this.children.push(child); return child; }
    addEventListener(ev, fn) { (this.listeners[ev] ||= []).push(fn); }
    click() { (this.listeners.click || []).forEach((fn) => fn({ target: this })); }
}
function setupMockDom() {
    globalThis.Node = MockNode;
    globalThis.document = { createElement: (tag) => new MockElement(tag) };
}
setupMockDom();

const { Badge } = await import('../js/components/Badge.js');

describe('Badge UI Component', () => {
    it('renders label and pulse dot when pulse is enabled', () => {
        const badge = new Badge({ label: 'Online', variant: 'success', pulse: true });
        assert.equal(badge.element.className, 'pg-badge pg-badge-success pg-badge-pulse');
        assert.equal(badge.element.children.length, 2);
        assert.equal(badge.element.children[0].className, 'pg-badge-dot');
        assert.equal(badge.element.children[1].textContent, 'Online');
    });

    it('updates label, variant, and removes pulse dot', () => {
        const badge = new Badge({ label: 'Online', variant: 'success', pulse: true });
        badge.update({ label: 'Offline', variant: 'danger', pulse: false });
        assert.equal(badge.element.className, 'pg-badge pg-badge-danger');
        assert.equal(badge.element.children.length, 1);
        assert.equal(badge.element.children[0].textContent, 'Offline');
    });
});