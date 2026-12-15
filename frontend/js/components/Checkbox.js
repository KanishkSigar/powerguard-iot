/**
 * PowerGuard IoT — Checkbox Component
 * Accessible checkbox control with indeterminate state support.
 */
export class Checkbox {
    constructor({ label = '', checked = false, disabled = false, indeterminate = false, onChange = null } = {}) {
        this.label = label;
        this.checked = checked;
        this.disabled = disabled;
        this.indeterminate = indeterminate;
        this.onChange = onChange;
        this.element = document.createElement('label');
        this.element.className = 'pg-checkbox';
        this.input = document.createElement('input');
        this.input.type = 'checkbox';
        this.input.addEventListener('change', () => {
            this.checked = this.input.checked;
            this.indeterminate = false;
            if (typeof this.onChange === 'function') {
                this.onChange(this.checked);
            }
        });
        this.render();
    }

    setChecked(checked) {
        this.checked = Boolean(checked);
        return this.render();
    }

    render() {
        this.element.innerHTML = '';
        this.input.checked = this.checked;
        this.input.disabled = this.disabled;
        this.input.indeterminate = this.indeterminate;
        this.element.classList.toggle('is-disabled', this.disabled);

        const text = document.createElement('span');
        text.className = 'pg-checkbox-label';
        text.textContent = this.label;

        this.element.appendChild(this.input);
        this.element.appendChild(text);
        return this.element;
    }
}