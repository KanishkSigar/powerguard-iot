/**
 * PowerGuard IoT — RadioButton Group Component
 * Single-choice radio control group with name scoping and change notifications.
 */
export class RadioButton {
    constructor({ name = 'pg-radio-group', options = [], value = null, onChange = null } = {}) {
        this.name = name;
        this.options = options;
        this.value = value;
        this.onChange = onChange;
        this.element = document.createElement('div');
        this.element.className = 'pg-radio-group';
        this.element.setAttribute('role', 'radiogroup');
        this.render();
    }

    setValue(value) {
        this.value = value;
        return this.render();
    }

    render() {
        this.element.innerHTML = '';
        this.options.forEach((opt) => {
            const label = document.createElement('label');
            label.className = 'pg-radio-option';

            const input = document.createElement('input');
            input.type = 'radio';
            input.name = this.name;
            input.value = String(opt.value);
            input.checked = this.value === opt.value;
            input.addEventListener('change', () => {
                if (input.checked) {
                    this.value = opt.value;
                    if (typeof this.onChange === 'function') this.onChange(opt.value);
                }
            });

            const text = document.createElement('span');
            text.textContent = opt.label;
            label.appendChild(input);
            label.appendChild(text);
            this.element.appendChild(label);
        });
        return this.element;
    }
}