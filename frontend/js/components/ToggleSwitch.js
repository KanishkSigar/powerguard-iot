/**
 * PowerGuard IoT — ToggleSwitch Component
 * Accessible switch control for smart relay actuation and dashboard settings.
 */
export class ToggleSwitch {
    constructor({ label = '', checked = false, disabled = false, onToggle = null } = {}) {
        this.label = label;
        this.checked = Boolean(checked);
        this.disabled = Boolean(disabled);
        this.onToggle = onToggle;
        this.element = document.createElement('button');
        this.element.type = 'button';
        this.element.setAttribute('role', 'switch');
        this.element.addEventListener('click', () => this.toggle());
        this.render();
    }

    toggle() {
        if (this.disabled) return;
        this.checked = !this.checked;
        this.render();
        if (typeof this.onToggle === 'function') {
            this.onToggle(this.checked);
        }
    }

    render() {
        this.element.className = `pg-switch${this.checked ? ' is-checked' : ''}`;
        this.element.disabled = this.disabled;
        this.element.setAttribute('aria-checked', String(this.checked));
        this.element.innerHTML = '';

        const thumb = document.createElement('span');
        thumb.className = 'pg-switch-thumb';
        const text = document.createElement('span');
        text.className = 'pg-switch-label';
        text.textContent = this.label;

        this.element.appendChild(thumb);
        if (this.label) this.element.appendChild(text);
        return this.element;
    }
}