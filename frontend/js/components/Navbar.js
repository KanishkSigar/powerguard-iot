/**
 * PowerGuard IoT — Navbar Component
 * Top dashboard bar with brand title, connection status badge, and action triggers.
 */
export class Navbar {
    constructor({ title = 'PowerGuard IoT', statusText = 'Live', onMenuToggle = null } = {}) {
        this.title = title;
        this.statusText = statusText;
        this.onMenuToggle = onMenuToggle;
        this.element = document.createElement('header');
        this.element.className = 'pg-navbar';
        this.render();
    }

    setStatus(statusText) {
        this.statusText = statusText;
        return this.render();
    }

    render() {
        this.element.innerHTML = '';

        const left = document.createElement('div');
        left.className = 'pg-navbar-left';
        const menuBtn = document.createElement('button');
        menuBtn.type = 'button';
        menuBtn.className = 'pg-navbar-menu-btn';
        menuBtn.setAttribute('aria-label', 'Toggle navigation');
        menuBtn.textContent = '☰';
        menuBtn.addEventListener('click', () => {
            if (typeof this.onMenuToggle === 'function') this.onMenuToggle();
        });

        const heading = document.createElement('span');
        heading.className = 'pg-navbar-title';
        heading.textContent = this.title;
        left.appendChild(menuBtn);
        left.appendChild(heading);

        const right = document.createElement('div');
        right.className = 'pg-navbar-right';
        const statusEl = document.createElement('span');
        statusEl.className = 'pg-navbar-status';
        statusEl.textContent = this.statusText;
        right.appendChild(statusEl);

        this.element.appendChild(left);
        this.element.appendChild(right);
        return this.element;
    }
}