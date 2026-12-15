/**
 * PowerGuard IoT — ProgressBar Component
 * Linear load meter with clamped percentage and threshold semantic colors.
 */
export class ProgressBar {
    constructor({ value = 0, max = 100, label = '' } = {}) {
        this.max = Math.max(1, max);
        this.value = Math.min(Math.max(0, value), this.max);
        this.label = label;
        this.element = document.createElement('div');
        this.element.className = 'pg-progress';
        this.render();
    }

    setValue(value) {
        this.value = Math.min(Math.max(0, value), this.max);
        return this.render();
    }

    getPercentage() {
        return Math.round((this.value / this.max) * 100);
    }

    render() {
        const pct = this.getPercentage();
        const level = pct >= 85 ? 'danger' : (pct >= 65 ? 'warning' : 'success');
        this.element.innerHTML = '';

        const track = document.createElement('div');
        track.className = 'pg-progress-track';
        track.setAttribute('role', 'progressbar');
        track.setAttribute('aria-valuemin', '0');
        track.setAttribute('aria-valuemax', String(this.max));
        track.setAttribute('aria-valuenow', String(this.value));
        if (this.label) track.setAttribute('aria-label', this.label);

        const fill = document.createElement('div');
        fill.className = `pg-progress-fill pg-progress-${level}`;
        fill.style.width = `${pct}%`;

        track.appendChild(fill);
        this.element.appendChild(track);
        return this.element;
    }
}