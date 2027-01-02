import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

function nextFocusIndex(currentIndex, key, totalItems) {
    if (totalItems <= 0) return -1;
    if (key === 'ArrowRight' || key === 'ArrowDown') return (currentIndex + 1) % totalItems;
    if (key === 'ArrowLeft' || key === 'ArrowUp') return (currentIndex - 1 + totalItems) % totalItems;
    if (key === 'Home') return 0;
    if (key === 'End') return totalItems - 1;
    return currentIndex;
}

describe('Accessibility Keyboard Navigation', () => {
    it('wraps focus index cleanly on arrow navigation', () => {
        assert.equal(nextFocusIndex(2, 'ArrowRight', 3), 0);
        assert.equal(nextFocusIndex(0, 'ArrowLeft', 3), 2);
    });

    it('jumps to first and last items on Home and End keys', () => {
        assert.equal(nextFocusIndex(2, 'Home', 5), 0);
        assert.equal(nextFocusIndex(1, 'End', 5), 4);
    });
});