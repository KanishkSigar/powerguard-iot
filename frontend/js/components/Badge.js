/**
 * PowerGuard IoT — Badge Component
 * Compact status indicator with optional live telemetry pulse dot.
 */
export class Badge {
    constructor({ label = '', variant = 'neutral', pulse = false } = {}) {
        this.label = label;
        this.variant = variant;
        this.pulse = pulse;
        this.element = document.createElement('span');
        this.render();
    }

    update({ label = this.label, variant = this.variant, pulse = this.pulse } = {}) {
        this.label = label;
        this.variant = variant;
        this.pulse = pulse;
        return this.render();
    }

    render() {
        this.element.className = `pg-badge pg-badge-${this.variant}${this.pulse ? ' pg-badge-pulse' : ''}`;
        this.element.innerHTML = '';
        if (this.pulse) {
            const dot = document.createElement('span');
            dot.className = 'pg-badge-dot';
            dot.setAttribute('aria-hidden', 'true');
            this.element.appendChild(dot);
        }
        const text = document.createElement('span');
        text.textContent = this.label;
        this.element.appendChild(text);
        return this.element;
    }
}