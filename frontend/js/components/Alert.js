/**
 * PowerGuard IoT — Alert Banner Component
 * Displays dismissible status notifications for power anomalies and system events.
 */
export class Alert {
    constructor({ message = '', variant = 'info', dismissible = true, onDismiss = null } = {}) {
        this.message = message;
        this.variant = variant;
        this.dismissible = dismissible;
        this.onDismiss = onDismiss;
        this.element = document.createElement('div');
        this.element.setAttribute('role', 'alert');
        this.render();
    }

    setMessage(message, variant = this.variant) {
        this.message = message;
        this.variant = variant;
        return this.render();
    }

    dismiss() {
        this.element.hidden = true;
        if (typeof this.onDismiss === 'function') {
            this.onDismiss();
        }
    }

    render() {
        this.element.className = `pg-alert pg-alert-${this.variant}`;
        this.element.hidden = false;
        this.element.innerHTML = '';

        const textSpan = document.createElement('span');
        textSpan.className = 'pg-alert-message';
        textSpan.textContent = this.message;
        this.element.appendChild(textSpan);

        if (this.dismissible) {
            const closeBtn = document.createElement('button');
            closeBtn.type = 'button';
            closeBtn.className = 'pg-alert-close';
            closeBtn.setAttribute('aria-label', 'Dismiss alert');
            closeBtn.textContent = '×';
            closeBtn.addEventListener('click', () => this.dismiss());
            this.element.appendChild(closeBtn);
        }
        return this.element;
    }
}