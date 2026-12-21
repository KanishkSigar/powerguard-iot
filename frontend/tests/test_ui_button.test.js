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

const { Button } = await import('../js/components/Button.js');

describe('Button UI Component', () => {
    it('fires onClick when enabled and not loading', () => {
        let clicks = 0;
        const btn = new Button({ label: 'Export CSV', variant: 'primary', onClick: () => { clicks += 1; } });
        assert.equal(btn.element.textContent, 'Export CSV');
        btn.element.click();
        assert.equal(clicks, 1);
    });

    it('blocks clicks and updates aria-busy when loading or disabled', () => {
        let clicks = 0;
        const btn = new Button({ label: 'Save', onClick: () => { clicks += 1; } });
        btn.setLoading(true);
        assert.equal(btn.element.disabled, true);
        assert.equal(btn.element.getAttribute('aria-busy'), 'true');
        assert.equal(btn.element.textContent, 'Loading...');
        btn.element.click();
        assert.equal(clicks, 0);

        btn.setLoading(false);
        btn.setDisabled(true);
        btn.element.click();
        assert.equal(clicks, 0);
    });
});