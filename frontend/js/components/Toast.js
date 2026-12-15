/**
 * PowerGuard IoT — Toast Notification Component
 * Transient floating alert toast with configurable auto-dismiss timer.
 */
export class Toast {
    constructor({ message = '', variant = 'info', durationMs = 4000, onClose = null } = {}) {
        this.message = message;
        this.variant = variant;
        this.durationMs = durationMs;
        this.onClose = onClose;
        this._timerId = null;
        this.element = document.createElement('div');
        this.element.setAttribute('role', 'status');
        this.element.setAttribute('aria-live', 'polite');
        this.render();
    }

    show(message = this.message, variant = this.variant) {
        this.message = message;
        this.variant = variant;
        this.element.hidden = false;
        this.render();
        if (this._timerId) clearTimeout(this._timerId);
        if (this.durationMs > 0) {
            this._timerId = setTimeout(() => this.hide(), this.durationMs);
        }
    }

    hide() {
        if (this._timerId) {
            clearTimeout(this._timerId);
            this._timerId = null;
        }
        this.element.hidden = true;
        if (typeof this.onClose === 'function') this.onClose();
    }

    render() {
        this.element.className = `pg-toast pg-toast-${this.variant}`;
        this.element.innerHTML = '';

        const text = document.createElement('span');
        text.className = 'pg-toast-message';
        text.textContent = this.message;

        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'pg-toast-close';
        closeBtn.setAttribute('aria-label', 'Close notification');
        closeBtn.textContent = '×';
        closeBtn.addEventListener('click', () => this.hide());

        this.element.appendChild(text);
        this.element.appendChild(closeBtn);
        return this.element;
    }
}