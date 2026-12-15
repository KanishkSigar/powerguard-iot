/**
 * PowerGuard IoT — Card Container Component
 * Elevated dashboard panel with header, body, and optional footer slots.
 */
export class Card {
    constructor({ title = '', subtitle = '', content = '', footer = null } = {}) {
        this.title = title;
        this.subtitle = subtitle;
        this.content = content;
        this.footer = footer;
        this.element = document.createElement('section');
        this.element.className = 'pg-card';
        this.render();
    }

    setContent(content) {
        this.content = content;
        return this.render();
    }

    render() {
        this.element.innerHTML = '';

        if (this.title || this.subtitle) {
            const header = document.createElement('header');
            header.className = 'pg-card-header';
            if (this.title) {
                const h3 = document.createElement('h3');
                h3.className = 'pg-card-title';
                h3.textContent = this.title;
                header.appendChild(h3);
            }
            if (this.subtitle) {
                const p = document.createElement('p');
                p.className = 'pg-card-subtitle';
                p.textContent = this.subtitle;
                header.appendChild(p);
            }
            this.element.appendChild(header);
        }

        const body = document.createElement('div');
        body.className = 'pg-card-body';
        if (typeof this.content === 'string') {
            body.textContent = this.content;
        } else if (this.content instanceof Node) {
            body.appendChild(this.content);
        }
        this.element.appendChild(body);

        if (this.footer) {
            const footerEl = document.createElement('footer');
            footerEl.className = 'pg-card-footer';
            if (typeof this.footer === 'string') {
                footerEl.textContent = this.footer;
            } else if (this.footer instanceof Node) {
                footerEl.appendChild(this.footer);
            }
            this.element.appendChild(footerEl);
        }
        return this.element;
    }
}