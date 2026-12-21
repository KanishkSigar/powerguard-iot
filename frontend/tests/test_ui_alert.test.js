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

const { Alert } = await import('../js/components/Alert.js');

describe('Alert UI Component', () => {
    it('renders message, role, and variant class', () => {
        const alert = new Alert({ message: 'Voltage spike detected', variant: 'danger' });
        assert.equal(alert.element.getAttribute('role'), 'alert');
        assert.equal(alert.element.className, 'pg-alert pg-alert-danger');
        assert.equal(alert.element.children[0].textContent, 'Voltage spike detected');
    });

    it('updates message and handles dismiss callback', () => {
        let dismissed = false;
        const alert = new Alert({ message: 'Initial', variant: 'info', onDismiss: () => { dismissed = true; } });
        alert.setMessage('Grid restored', 'success');
        assert.equal(alert.element.className, 'pg-alert pg-alert-success');
        assert.equal(alert.element.children[0].textContent, 'Grid restored');
        alert.element.children[1].click();
        assert.equal(alert.element.hidden, true);
        assert.equal(dismissed, true);
    });
});