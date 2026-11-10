import { usePreferredReducedMotion } from '@vueuse/core';

export function useHorizontalItemScroll() {
    const reducedMotion = usePreferredReducedMotion();

    return function scrollToItem(
        list: HTMLElement,
        item: HTMLElement,
        { immediate = false, onlyIfHidden = false } = {},
    ) {
        const itemRect = item.getBoundingClientRect();
        const listRect = list.getBoundingClientRect();
        if (onlyIfHidden && itemRect.left >= listRect.left && itemRect.right <= listRect.right) return;

        const listStyle = getComputedStyle(list);
        const left = listStyle.direction === 'rtl'
            ? itemRect.right - listRect.right + parseFloat(listStyle.paddingRight)
            : itemRect.left - listRect.left - parseFloat(listStyle.paddingLeft);
        list.scrollBy({ left, behavior: immediate || reducedMotion.value === 'reduce' ? 'instant' : 'smooth' });
    };
}
