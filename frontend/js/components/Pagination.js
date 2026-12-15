/**
 * PowerGuard IoT — Pagination Component
 * Navigates multi-page telemetry logs and historical records.
 */
export class Pagination {
    constructor({ currentPage = 1, totalPages = 1, onPageChange = null } = {}) {
        this.totalPages = Math.max(1, totalPages);
        this.currentPage = Math.min(Math.max(1, currentPage), this.totalPages);
        this.onPageChange = onPageChange;
        this.element = document.createElement('nav');
        this.element.className = 'pg-pagination';
        this.element.setAttribute('aria-label', 'Pagination');
        this.render();
    }

    goToPage(page) {
        const clamped = Math.min(Math.max(1, page), this.totalPages);
        if (clamped !== this.currentPage) {
            this.currentPage = clamped;
            this.render();
            if (typeof this.onPageChange === 'function') {
                this.onPageChange(this.currentPage);
            }
        }
    }

    render() {
        this.element.innerHTML = '';

        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'pg-page-btn';
        prevBtn.textContent = 'Previous';
        prevBtn.disabled = this.currentPage <= 1;
        prevBtn.addEventListener('click', () => this.goToPage(this.currentPage - 1));

        const info = document.createElement('span');
        info.className = 'pg-page-info';
        info.textContent = `Page ${this.currentPage} of ${this.totalPages}`;

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'pg-page-btn';
        nextBtn.textContent = 'Next';
        nextBtn.disabled = this.currentPage >= this.totalPages;
        nextBtn.addEventListener('click', () => this.goToPage(this.currentPage + 1));

        this.element.appendChild(prevBtn);
        this.element.appendChild(info);
        this.element.appendChild(nextBtn);
        return this.element;
    }
}