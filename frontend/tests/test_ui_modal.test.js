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

const { Modal } = await import('../js/components/Modal.js');

describe('Modal UI Component', () => {
    it('is hidden initially and becomes visible when opened', () => {
        const modal = new Modal({ title: 'Device Settings', content: 'Configure CT clamp' });
        assert.equal(modal.element.getAttribute('role'), 'dialog');
        assert.equal(modal.element.getAttribute('aria-modal'), 'true');
        assert.equal(modal.element.hidden, true);

        modal.open();
        assert.equal(modal.isOpen, true);
        assert.equal(modal.element.hidden, false);
    });

    it('closes on backdrop click or close button and fires onClose', () => {
        let closedCount = 0;
        const modal = new Modal({ title: 'Alert Details', content: 'High load', onClose: () => { closedCount += 1; } });
        modal.open();
        modal.element.click();
        assert.equal(modal.isOpen, false);
        assert.equal(modal.element.hidden, true);
        assert.equal(closedCount, 1);

        modal.open();
        const closeBtn = modal.element.children[0].children[0].children[1];
        closeBtn.click();
        assert.equal(modal.isOpen, false);
        assert.equal(closedCount, 2);
    });
});