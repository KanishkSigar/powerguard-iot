/**
 * PowerGuard IoT — Accordion Component
 * Collapsible panel group with ARIA state management.
 */
export class Accordion {
    constructor({ items = [], allowMultiple = false } = {}) {
        this.items = items;
        this.allowMultiple = allowMultiple;
        this.element = document.createElement('div');
        this.element.className = 'pg-accordion';
        this.render();
    }

    toggleItem(index) {
        const panels = this.element.querySelectorAll('.pg-accordion-item');
        panels.forEach((panel, i) => {
            const btn = panel.querySelector('.pg-accordion-trigger');
            const body = panel.querySelector('.pg-accordion-body');
            if (i === index) {
                const expanded = btn.getAttribute('aria-expanded') === 'true';
                btn.setAttribute('aria-expanded', String(!expanded));
                body.hidden = expanded;
                panel.classList.toggle('open', !expanded);
            } else if (!this.allowMultiple) {
                btn.setAttribute('aria-expanded', 'false');
                body.hidden = true;
                panel.classList.remove('open');
            }
        });
    }

    render() {
        this.element.innerHTML = '';
        this.items.forEach((item, index) => {
            const wrapper = document.createElement('div');
            wrapper.className = `pg-accordion-item${item.open ? ' open' : ''}`;

            const trigger = document.createElement('button');
            trigger.type = 'button';
            trigger.className = 'pg-accordion-trigger';
            trigger.setAttribute('aria-expanded', String(Boolean(item.open)));
            trigger.textContent = item.title || '';
            trigger.addEventListener('click', () => this.toggleItem(index));

            const body = document.createElement('div');
            body.className = 'pg-accordion-body';
            body.hidden = !item.open;
            if (typeof item.content === 'string') {
                body.textContent = item.content;
            } else if (item.content instanceof Node) {
                body.appendChild(item.content);
            }

            wrapper.appendChild(trigger);
            wrapper.appendChild(body);
            this.element.appendChild(wrapper);
        });
        return this.element;
    }
}