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

const { Card } = await import('../js/components/Card.js');

describe('Card UI Component', () => {
    it('renders header, body, and optional footer', () => {
        const card = new Card({
            title: 'Phase A Load',
            subtitle: 'Main Breaker',
            content: '2,450 W',
            footer: 'Updated 2s ago',
        });
        assert.equal(card.element.className, 'pg-card');
        assert.equal(card.element.children.length, 3);
        assert.equal(card.element.children[0].children[0].textContent, 'Phase A Load');
        assert.equal(card.element.children[1].textContent, '2,450 W');
        assert.equal(card.element.children[2].textContent, 'Updated 2s ago');
    });

    it('supports updating body content with a DOM node', () => {
        const card = new Card({ title: 'Telemetry', content: 'Initial' });
        const customNode = document.createElement('span');
        customNode.textContent = '230.4 V';
        card.setContent(customNode);
        assert.equal(card.element.children[1].children[0].textContent, '230.4 V');
    });
});