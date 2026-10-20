import { defineCustomElements } from './lib/components';
import monkeyAppMarkup from './monkey-app.html?raw';

defineCustomElements();

function findMonkeyApp() {
    return document.getElementById('monkey-app')
        ?? document.getElementById('monkey_app')
        ?? document.getElementById('monkey app');
}

function mountMonkeyApp() {
    const app = findMonkeyApp();
    if (!app) {
        console.warn('[Corallium] Monkey app container was not found.');
        return;
    }

    app.innerHTML = monkeyAppMarkup;

    const pager = app.querySelector<HTMLElement>('#corallium-monkey-pager');
    if (pager) {
        Object.assign(pager, {
            itemsState: [1, 0, 0],
            scrollState: {
                visibleFraction: 0.33,
                shiftFraction: 0,
            },
        });
    }

    console.info('[Corallium] Monkey app mounted.');
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountMonkeyApp, { once: true });
} else {
    mountMonkeyApp();
}
