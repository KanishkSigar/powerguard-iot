/**
 * PowerGuard IoT — Button Component
 * Supports variants, disabled state, loading state, and click callbacks.
 */
export class Button {
    constructor({ label = 'Action', variant = 'primary', disabled = false, loading = false, onClick = null } = {}) {
        this.label = label;
        this.variant = variant;
        this.disabled = disabled;
        this.loading = loading;
        this.onClick = onClick;
        this.element = document.createElement('button');
        this.element.type = 'button';
        this.element.addEventListener('click', (e) => {
            if (!this.disabled && !this.loading && typeof this.onClick === 'function') {
                this.onClick(e);
            }
        });
        this.render();
    }

    setLoading(isLoading) {
        this.loading = Boolean(isLoading);
        return this.render();
    }

    setDisabled(isDisabled) {
        this.disabled = Boolean(isDisabled);
        return this.render();
    }

    render() {
        this.element.className = `pg-btn pg-btn-${this.variant}${this.loading ? ' is-loading' : ''}`;
        this.element.disabled = this.disabled || this.loading;
        this.element.setAttribute('aria-busy', String(this.loading));
        this.element.textContent = this.loading ? 'Loading...' : this.label;
        return this.element;
    }
}