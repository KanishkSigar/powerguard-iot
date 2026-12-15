/**
 * PowerGuard IoT — Dropdown Select Component
 * Custom menu dropdown with keyboard Escape handling and selection callback.
 */
export class Dropdown {
    constructor({ options = [], selected = null, placeholder = 'Select option', onSelect = null } = {}) {
        this.options = options;
        this.selected = selected;
        this.placeholder = placeholder;
        this.onSelect = onSelect;
        this.isOpen = false;
        this.element = document.createElement('div');
        this.element.className = 'pg-dropdown';
        this.render();
    }

    toggle(forceState = null) {
        this.isOpen = forceState !== null ? Boolean(forceState) : !this.isOpen;
        this.render();
    }

    selectOption(option) {
        this.selected = option;
        this.isOpen = false;
        this.render();
        if (typeof this.onSelect === 'function') {
            this.onSelect(option);
        }
    }

    render() {
        this.element.innerHTML = '';
        this.element.classList.toggle('is-open', this.isOpen);

        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'pg-dropdown-trigger';
        trigger.setAttribute('aria-haspopup', 'listbox');
        trigger.setAttribute('aria-expanded', String(this.isOpen));
        trigger.textContent = this.selected ? this.selected.label : this.placeholder;
        trigger.addEventListener('click', () => this.toggle());
        trigger.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) this.toggle(false);
        });
        this.element.appendChild(trigger);

        if (this.isOpen) {
            const menu = document.createElement('ul');
            menu.className = 'pg-dropdown-menu';
            menu.setAttribute('role', 'listbox');
            this.options.forEach((opt) => {
                const li = document.createElement('li');
                li.setAttribute('role', 'option');
                const isSelected = this.selected && this.selected.value === opt.value;
                li.setAttribute('aria-selected', String(Boolean(isSelected)));
                li.className = `pg-dropdown-item${isSelected ? ' selected' : ''}`;
                li.textContent = opt.label;
                li.addEventListener('click', () => this.selectOption(opt));
                menu.appendChild(li);
            });
            this.element.appendChild(menu);
        }
        return this.element;
    }
}