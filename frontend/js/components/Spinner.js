/**
 * PowerGuard IoT — Spinner Component
 * Accessible loading indicator with configurable size variants.
 */
export class Spinner {
    constructor({ size = 'md', label = 'Loading data...' } = {}) {
        this.size = size;
        this.label = label;
        this.element = document.createElement('div');
        this.element.setAttribute('role', 'status');
        this.render();
    }

    render() {
        this.element.className = `pg-spinner pg-spinner-${this.size}`;
        this.element.setAttribute('aria-label', this.label);
        this.element.innerHTML = '';
        const srText = document.createElement('span');
        srText.className = 'sr-only';
        srText.textContent = this.label;
        this.element.appendChild(srText);
        return this.element;
    }
}