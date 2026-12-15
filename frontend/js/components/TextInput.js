/**
 * PowerGuard IoT — TextInput Component
 * Form field with label, validation error feedback, and input change handlers.
 */
export class TextInput {
    constructor({ label = '', value = '', placeholder = '', error = '', type = 'text', onInput = null } = {}) {
        this.label = label;
        this.value = value;
        this.placeholder = placeholder;
        this.error = error;
        this.type = type;
        this.onInput = onInput;
        this.element = document.createElement('div');
        this.element.className = 'pg-field';
        this.render();
    }

    setError(errorMsg) {
        this.error = errorMsg || '';
        return this.render();
    }

    getValue() {
        return this.value;
    }

    render() {
        this.element.innerHTML = '';
        this.element.classList.toggle('has-error', Boolean(this.error));

        if (this.label) {
            const labelEl = document.createElement('label');
            labelEl.className = 'pg-field-label';
            labelEl.textContent = this.label;
            this.element.appendChild(labelEl);
        }

        const input = document.createElement('input');
        input.type = this.type;
        input.className = 'pg-field-input';
        input.value = this.value;
        input.placeholder = this.placeholder;
        input.setAttribute('aria-invalid', String(Boolean(this.error)));
        input.addEventListener('input', () => {
            this.value = input.value;
            if (typeof this.onInput === 'function') this.onInput(this.value);
        });
        this.element.appendChild(input);

        if (this.error) {
            const errEl = document.createElement('span');
            errEl.className = 'pg-field-error';
            errEl.textContent = this.error;
            this.element.appendChild(errEl);
        }
        return this.element;
    }
}