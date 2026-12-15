/**
 * PowerGuard IoT — Tabs Component
 * Accessible tab switcher with role="tablist" and panel visibility toggling.
 */
export class Tabs {
    constructor({ tabs = [], activeIndex = 0, onTabChange = null } = {}) {
        this.tabs = tabs;
        this.activeIndex = Math.min(Math.max(0, activeIndex), Math.max(0, tabs.length - 1));
        this.onTabChange = onTabChange;
        this.element = document.createElement('div');
        this.element.className = 'pg-tabs';
        this.render();
    }

    selectTab(index) {
        if (index >= 0 && index < this.tabs.length) {
            this.activeIndex = index;
            this.render();
            if (typeof this.onTabChange === 'function') {
                this.onTabChange(this.tabs[index], index);
            }
        }
    }

    render() {
        this.element.innerHTML = '';

        const tabList = document.createElement('div');
        tabList.className = 'pg-tab-list';
        tabList.setAttribute('role', 'tablist');

        const panelContainer = document.createElement('div');
        panelContainer.className = 'pg-tab-panels';

        this.tabs.forEach((tab, index) => {
            const isActive = index === this.activeIndex;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.setAttribute('role', 'tab');
            btn.setAttribute('aria-selected', String(isActive));
            btn.className = `pg-tab-btn${isActive ? ' active' : ''}`;
            btn.textContent = tab.label || '';
            btn.addEventListener('click', () => this.selectTab(index));
            tabList.appendChild(btn);

            const panel = document.createElement('div');
            panel.setAttribute('role', 'tabpanel');
            panel.className = 'pg-tab-panel';
            panel.hidden = !isActive;
            if (typeof tab.content === 'string') {
                panel.textContent = tab.content;
            } else if (tab.content instanceof Node) {
                panel.appendChild(tab.content);
            }
            panelContainer.appendChild(panel);
        });

        this.element.appendChild(tabList);
        this.element.appendChild(panelContainer);
        return this.element;
    }
}