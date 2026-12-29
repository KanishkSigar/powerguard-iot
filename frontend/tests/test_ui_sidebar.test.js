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

const { Sidebar } = await import('../js/components/Sidebar.js');

describe('Sidebar UI Component', () => {
    const items = [
        { id: 'realtime', label: 'Real-time' },
        { id: 'history', label: 'History' },
        { id: 'alerts', label: 'Alerts' },
    ];

    it('highlights active item and invokes onSelect when link clicked', () => {
        let selectedItem = null;
        const sidebar = new Sidebar({ items, activeId: 'realtime', onSelect: (item) => { selectedItem = item; } });
        const navList = sidebar.element.children[0];
        assert.equal(navList.children[0].children[0].className, 'pg-sidebar-link active');

        navList.children[2].children[0].click();
        assert.equal(sidebar.activeId, 'alerts');
        assert.deepEqual(selectedItem, { id: 'alerts', label: 'Alerts' });
        assert.equal(sidebar.element.children[0].children[2].children[0].className, 'pg-sidebar-link active');
    });

    it('toggles collapsed class state', () => {
        const sidebar = new Sidebar({ items, collapsed: false });
        assert.equal(sidebar.element.className, 'pg-sidebar');
        sidebar.toggleCollapse();
        assert.equal(sidebar.collapsed, true);
        assert.equal(sidebar.element.className, 'pg-sidebar is-collapsed');
    });
});