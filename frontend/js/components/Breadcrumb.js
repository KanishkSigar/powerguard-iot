/**
 * PowerGuard IoT — Breadcrumb Navigation Component
 * Renders hierarchical location trails with ARIA current-page semantics.
 */
export class Breadcrumb {
    constructor({ items = [], onNavigate = null } = {}) {
        this.items = items;
        this.onNavigate = onNavigate;
        this.element = document.createElement('nav');
        this.element.className = 'pg-breadcrumb';
        this.element.setAttribute('aria-label', 'Breadcrumb');
        this.render();
    }

    setItems(items) {
        this.items = items;
        return this.render();
    }

    render() {
        this.element.innerHTML = '';
        const list = document.createElement('ol');
        list.className = 'pg-breadcrumb-list';

        this.items.forEach((item, index) => {
            const li = document.createElement('li');
            li.className = 'pg-breadcrumb-item';
            const isLast = index === this.items.length - 1;

            if (isLast) {
                const span = document.createElement('span');
                span.textContent = item.label || '';
                span.setAttribute('aria-current', 'page');
                li.appendChild(span);
            } else {
                const link = document.createElement('a');
                link.href = item.href || '#';
                link.textContent = item.label || '';
                link.addEventListener('click', (e) => {
                    if (typeof this.onNavigate === 'function') {
                        e.preventDefault();
                        this.onNavigate(item, index);
                    }
                });
                li.appendChild(link);
            }
            list.appendChild(li);
        });

        this.element.appendChild(list);
        return this.element;
    }
}