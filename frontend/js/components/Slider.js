/**
 * PowerGuard IoT — Slider Component
 * Numeric range control for setting power limits and alert thresholds.
 */
export class Slider {
    constructor({ min = 0, max = 5000, step = 50, value = 2000, unit = 'W', onChange = null } = {}) {
        this.min = min;
        this.max = max;
        this.step = step;
        this.value = Math.min(Math.max(min, value), max);
        this.unit = unit;
        this.onChange = onChange;
        this.element = document.createElement('div');
        this.element.className = 'pg-slider';
        this.render();
    }

    setValue(value) {
        this.value = Math.min(Math.max(this.min, Number(value)), this.max);
        return this.render();
    }

    render() {
        this.element.innerHTML = '';

        const input = document.createElement('input');
        input.type = 'range';
        input.className = 'pg-slider-input';
        input.min = String(this.min);
        input.max = String(this.max);
        input.step = String(this.step);
        input.value = String(this.value);

        const readout = document.createElement('span');
        readout.className = 'pg-slider-value';
        readout.textContent = `${this.value}${this.unit}`;

        input.addEventListener('input', () => {
            this.value = Number(input.value);
            readout.textContent = `${this.value}${this.unit}`;
            if (typeof this.onChange === 'function') this.onChange(this.value);
        });

        this.element.appendChild(input);
        this.element.appendChild(readout);
        return this.element;
    }
}