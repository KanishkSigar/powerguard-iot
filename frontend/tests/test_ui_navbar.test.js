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

const { Navbar } = await import('../js/components/Navbar.js');

describe('Navbar UI Component', () => {
    it('renders title, status badge, and triggers menu toggle callback', () => {
        let toggled = 0;
        const nav = new Navbar({ title: 'PowerGuard IoT', statusText: 'Live', onMenuToggle: () => { toggled += 1; } });
        const left = nav.element.children[0];
        const right = nav.element.children[1];
        assert.equal(left.children[1].textContent, 'PowerGuard IoT');
        assert.equal(right.children[0].textContent, 'Live');

        left.children[0].click();
        assert.equal(toggled, 1);
    });

    it('updates live status indicator via setStatus', () => {
        const nav = new Navbar({ statusText: 'Connecting' });
        nav.setStatus('Offline');
        assert.equal(nav.element.children[1].children[0].textContent, 'Offline');
    });
});