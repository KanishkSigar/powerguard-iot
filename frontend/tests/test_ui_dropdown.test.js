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
    click() { (this.listeners.click || []).forEach((fn) => fn({ target: this, preventDefault: () => {} })); }
    dispatchKey(key) { (this.listeners.keydown || []).forEach((fn) => fn({ key })); }
}
function setupMockDom() {
    globalThis.Node = MockNode;
    globalThis.document = { createElement: (tag) => new MockElement(tag) };
}
setupMockDom();

const { Dropdown } = await import('../js/components/Dropdown.js');

describe('Dropdown UI Component', () => {
    const options = [
        { label: 'Phase A', value: 'phase_a' },
        { label: 'Phase B', value: 'phase_b' },
    ];

    it('opens menu on trigger click and closes on Escape key', () => {
        const dd = new Dropdown({ options, placeholder: 'Select channel' });
        assert.equal(dd.element.children.length, 1);
        assert.equal(dd.element.children[0].getAttribute('aria-expanded'), 'false');

        dd.element.children[0].click();
        assert.equal(dd.isOpen, true);
        assert.equal(dd.element.children.length, 2);
        assert.equal(dd.element.children[0].getAttribute('aria-expanded'), 'true');

        dd.element.children[0].dispatchKey('Escape');
        assert.equal(dd.isOpen, false);
        assert.equal(dd.element.children.length, 1);
    });

    it('selects option, updates trigger label, and invokes onSelect', () => {
        let picked = null;
        const dd = new Dropdown({ options, onSelect: (opt) => { picked = opt; } });
        dd.toggle(true);
        const menu = dd.element.children[1];
        menu.children[1].click();
        assert.equal(dd.isOpen, false);
        assert.deepEqual(picked, { label: 'Phase B', value: 'phase_b' });
        assert.equal(dd.element.children[0].textContent, 'Phase B');
    });
});