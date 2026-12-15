/**
 * PowerGuard IoT — Sidebar Navigation Component
 * Collapsible vertical navigation rail with active route highlighting.
 */
export class Sidebar {
    constructor({ items = [], activeId = null, collapsed = false, onSelect = null } = {}) {
        this.items = items;
        this.activeId = activeId;
        this.collapsed = collapsed;
        this.onSelect = onSelect;
        this.element = document.createElement('aside');
        this.element.setAttribute('aria-label', 'Main navigation');
        this.render();
    }

    setActive(id) {
        this.activeId = id;
        return this.render();
    }

    toggleCollapse() {
        this.collapsed = !this.collapsed;
        return this.render();
    }

    render() {
        this.element.className = `pg-sidebar${this.collapsed ? ' is-collapsed' : ''}`;
        this.element.innerHTML = '';

        const list = document.createElement('ul');
        list.className = 'pg-sidebar-nav';
        this.items.forEach((item) => {
            const li = document.createElement('li');
            const link = document.createElement('a');
            link.href = item.href || '#';
            link.className = `pg-sidebar-link${item.id === this.activeId ? ' active' : ''}`;
            link.textContent = item.label || '';
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.activeId = item.id;
                this.render();
                if (typeof this.onSelect === 'function') this.onSelect(item);
            });
            li.appendChild(link);
            list.appendChild(li);
        });

        this.element.appendChild(list);
        return this.element;
    }
}