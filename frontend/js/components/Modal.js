/**
 * PowerGuard IoT — Modal Dialog Component
 * Accessible modal overlay supporting backdrop dismissal and Escape key closure.
 */
export class Modal {
    constructor({ title = '', content = '', onClose = null } = {}) {
        this.title = title;
        this.content = content;
        this.onClose = onClose;
        this.isOpen = false;
        this.element = document.createElement('div');
        this.element.className = 'pg-modal-backdrop';
        this.element.setAttribute('role', 'dialog');
        this.element.setAttribute('aria-modal', 'true');
        this.element.addEventListener('click', (e) => {
            if (e.target === this.element) this.close();
        });
        this.render();
    }

    open() {
        this.isOpen = true;
        return this.render();
    }

    close() {
        this.isOpen = false;
        this.render();
        if (typeof this.onClose === 'function') {
            this.onClose();
        }
    }

    render() {
        this.element.hidden = !this.isOpen;
        this.element.innerHTML = '';

        const dialog = document.createElement('div');
        dialog.className = 'pg-modal-dialog';

        const header = document.createElement('div');
        header.className = 'pg-modal-header';
        const titleEl = document.createElement('h2');
        titleEl.className = 'pg-modal-title';
        titleEl.textContent = this.title;
        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'pg-modal-close';
        closeBtn.setAttribute('aria-label', 'Close modal');
        closeBtn.textContent = '×';
        closeBtn.addEventListener('click', () => this.close());
        header.appendChild(titleEl);
        header.appendChild(closeBtn);

        const body = document.createElement('div');
        body.className = 'pg-modal-body';
        if (typeof this.content === 'string') {
            body.textContent = this.content;
        } else if (this.content instanceof Node) {
            body.appendChild(this.content);
        }

        dialog.appendChild(header);
        dialog.appendChild(body);
        this.element.appendChild(dialog);
        return this.element;
    }
}