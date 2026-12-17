import { createNoScroll, NoScrollAttrs } from '@fluejs/noscroll';

// Coral sets overflow-x: clip on html, so body overflow no longer controls the viewport.
// Share the library's modal counter and keep scrollbar compensation on body only.
const viewportLock = document.createElement('style');
viewportLock.textContent = `html:has(> body[${NoScrollAttrs.SCROLL_DISABLED}]) { overflow: hidden !important; }`;

export const { createPageScrollToggler } = createNoScroll({
    onInitScrollDisable: () => document.head.append(viewportLock),
    onResetScrollDisable: () => viewportLock.remove()
});
