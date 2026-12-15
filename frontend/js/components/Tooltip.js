/**
 * PowerGuard IoT — Tooltip Component
 * Hover/focus contextual tooltip for metric explanations and status hints.
 */
export class Tooltip {
    constructor({ text = '', placement = 'top' } = {}) {
        this.text = text;
        this.placement = placement;
        this.visible = false;
        this.element = document.createElement('div');
        this.element.setAttribute('role', 'tooltip');
        this.render();
    }

    show(text = this.text) {
        this.text = text;
        this.visible = true;
        return this.render();
    }

    hide() {
        this.visible = false;
        return this.render();
    }

    render() {
        this.element.className = `pg-tooltip pg-tooltip-${this.placement}`;
        this.element.hidden = !this.visible;
        this.element.textContent = this.text;
        return this.element;
    }
}