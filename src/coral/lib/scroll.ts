export function scrollToItem(
    list: HTMLElement,
    item: HTMLElement,
    { immediate = false, onlyIfHidden = false } = {},
) {
    const itemRect = item.getBoundingClientRect();
    const listRect = list.getBoundingClientRect();
    if (onlyIfHidden && itemRect.left >= listRect.left && itemRect.right <= listRect.right) return;

    const listStyle = getComputedStyle(list);
    const left = listStyle.direction === 'rtl'
        ? itemRect.right - listRect.right + (parseFloat(listStyle.paddingRight) || 0)
        : itemRect.left - listRect.left - (parseFloat(listStyle.paddingLeft) || 0);
    list.scrollBy({ left, behavior: immediate || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}
