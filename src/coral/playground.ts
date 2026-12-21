import { preservePlayground } from '../../tools/dev/preserve-dom.ts';
import landingMarkup from './landing.html?raw';
import playgroundMarkup from './playground.html?raw';

type PlaygroundWindow = typeof globalThis & {
    __coralliumPlaygroundCleanup__?: () => void;
};

const APP_ID = 'corallium-playground-app';
const APP_STYLE_ID = `${APP_ID}-styles`;
const PAGE_STYLE_ID = `${APP_ID}-page-styles`;

const appStyles = `
    #${APP_ID} {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        min-width: 0;
        color: var(--playground-text);
        background: var(--playground-background);
    }

    #${APP_ID} .playground-section {
        --coral-section-padding-inline: 0px;
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 16px;
        border-top: 1px solid #cbd5e1;
    }

    #${APP_ID} .playground-inline {
        display: flex;
        min-width: 0;
        flex-wrap: wrap;
        gap: 16px;
        align-items: center;
    }

    #${APP_ID} .playground-grid {
        min-width: 0;
        display: grid;
        gap: 20px;
    }

    #${APP_ID} .playground-grid.two-columns {
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
    }

    #${APP_ID} .playground-utilities {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 32px;
        overflow-wrap: anywhere;
    }
    #${APP_ID} .playground-utilities code {
        color: var(--playground-muted);
        font: 14px/20px monospace;
        white-space: normal;
    }
    #${APP_ID} .playground-type-list {
        display: grid;
        gap: 16px;
        align-content: start;
        background: var(--playground-surface);
    }
    #${APP_ID} .playground-spacing-scale {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));
    }
    #${APP_ID} .playground-spacing-scale > div {
        display: grid;
        grid-template-columns: 108px auto;
        align-items: center;
        justify-items: start;
    }
    #${APP_ID} .playground-spacing-scale span {
        height: 12px;
        background: currentColor;
    }
    #${APP_ID} .playground-utility-examples {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
    }
    #${APP_ID} .playground-spacing-demo {
        display: grid;
        background: color-mix(in srgb, currentColor 16%, transparent);
    }
    #${APP_ID} .playground-spacing-demo span {
        padding: 8px;
        background: var(--playground-surface);
        text-align: center;
    }

    #${APP_ID} .playground-flex-demo {
        min-height: 168px;
        padding: 12px;
        box-sizing: border-box;
        background: color-mix(in srgb, currentColor 10%, transparent);
    }
    #${APP_ID} .playground-flex-demo span {
        width: 36px;
        line-height: 36px;
        height: 36px;
        text-align: center;
        border-radius: 8px;
        background: var(--playground-surface);
    }

    #${APP_ID} .playground-sample-image {
        position: relative;
        isolation: isolate;
        min-height: 260px;
        border-radius: 24px;
        overflow: hidden;
    }

    #${APP_ID} #playground-overlays {
        container: coral-bubble-placement / inline-size;
    }

    #${APP_ID} .playground-variant-name { min-width: 64px; }
    #${APP_ID} .playground-toolbar { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; }
    #${APP_ID} .playground-control { display: flex; flex-wrap: wrap; min-width: 0; gap: 12px; align-items: center; }
    #${APP_ID} .playground-control select {
        padding: 8px; border: 1px solid #94a3b8;
        border-radius: 8px; background: var(--playground-surface); color: var(--playground-text); max-width: 100%;
    }
    #${APP_ID} .playground-control input { accent-color: #006db3; }
    #${APP_ID} .playground-header { display: grid; gap: 16px; }
    /* Coral's shell has no side gutters below 992px. Keep demos at full width. */
    @media (width < 992px) {
        #${APP_ID} .playground-header,
        #${APP_ID} .playground-section > :is(h2, .playground-utilities, .playground-note, .playground-toolbar, .playground-parts) {
            padding-inline: 16px;
        }
    }
    #${APP_ID} .playground-nav { display: flex; flex-wrap: wrap; gap: 8px; }
    #${APP_ID} .playground-nav a {
        padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;
        color: var(--playground-text); background: var(--playground-surface); text-decoration: none;
    }
    #${APP_ID} .playground-nav a:hover { background: var(--playground-surface); }
    #${APP_ID} .playground-parts { min-width: 0; color: var(--playground-text); }
    #${APP_ID} .playground-parts summary { cursor: pointer; }
    #${APP_ID} .playground-parts .playground-control { margin-top: 16px; }
    #${APP_ID} .parts-customized coral-bubble::part(trigger) { border-radius: 12px; outline: 2px solid #b45309; }
    #${APP_ID} .parts-customized coral-nav-button::part(button) { border-radius: 8px; outline: 2px solid #b45309; }
    #${APP_ID} .parts-customized coral-slider::part(nav-button) { border-radius: 8px; outline: 2px solid #b45309; }
    #${APP_ID} .parts-customized coral-slider::part(pager-dot) { width: 16px; height: 16px; border-radius: 4px; }
    #${APP_ID} .playground-scroll { overflow-x: auto; }
    #${APP_ID} .resort-card::part(card) { flex-direction: column; }
    #${APP_ID} .resort-card::part(visual) { flex: none; aspect-ratio: 2 / 1; }
    #${APP_ID} .resort-card::part(textual) { flex: 1 0 auto; }
    #${APP_ID} .resort-card::part(info) { padding: 24px; gap: 8px; }
    #${APP_ID} .resort-card::part(actions) { padding-top: 8px; }
    #${APP_ID} .resort-card button { width: 100%; }
    @container (width < 200px) {
        #${APP_ID} .resort-card::part(info) { padding: 12px; }
        #${APP_ID} .resort-card button { padding-inline: 8px; }
    }
    #${APP_ID} .playground-benefit-examples { display: flex; flex-wrap: wrap; gap: 24px; }
    #${APP_ID} .playground-benefit-examples > coral-benefit { flex: 1 1 272px; }
    #${APP_ID} .playground-page-demo { display: block; min-width: 0; }
    #${APP_ID} .playground-page-target { min-height: 360px; box-sizing: border-box; padding: 24px 0; }

    /* The demo action is laid out by popup, and styled by coral-button. */
    #${APP_ID} coral-popup > coral-button[slot='action'] {
        display: grid;
        width: 100%;
        padding: 0;
        border: 0;
        background: transparent;
    }

    #${APP_ID} .playground-note {
        color: var(--playground-muted);
    }
`;

const pageStyles = `
    html.${APP_ID}-active [class*="HeaderTopBar_headerLimitedContainer__"] {
        container: coral-bubble-header / inline-size;
    }

    html.${APP_ID}-active {
        --playground-background: #f5f7fb;
        --playground-surface: #fff;
        --playground-text: #172b45;
        --playground-muted: #516079;
        color-scheme: light;
        background: var(--playground-background);
    }

    html.${APP_ID}-active[data-page-theme="dark"] {
        --playground-background: #18181e;
        --playground-surface: #24242c;
        --playground-text: #f5f7fb;
        --playground-muted: #b8c5d6;
        color-scheme: dark;
    }

    body.${APP_ID}-active {
        margin: 0;
        min-height: 100vh;
        background: var(--playground-background);
    }
`;

const existingCleanup = (globalThis as PlaygroundWindow).__coralliumPlaygroundCleanup__;
existingCleanup?.();

let stopPreview: (() => void) | undefined;
void import('./lib/index.ts').then(() => {
    if (import.meta.env.DEV) {
        stopPreview = preservePlayground(mount);
    } else {
        mount(document.getElementById('app')!);
    }
});

function mount(host: HTMLElement) {
    if (new URLSearchParams(location.search).get('view') === 'landing') {
        const template = document.createElement('template');
        template.innerHTML = landingMarkup;
        const sections = Array.from(template.content.querySelectorAll('section'));
        host.replaceChildren(...sections);
        (globalThis as PlaygroundWindow).__coralliumPlaygroundCleanup__ = () => {
            stopPreview?.();
            sections.forEach(section => section.remove());
        };
        return sections;
    }

    ensureStyleTag(APP_STYLE_ID, appStyles);
    ensureStyleTag(PAGE_STYLE_ID, pageStyles);
    document.documentElement.classList.add(`${APP_ID}-active`);
    document.body.classList.add(`${APP_ID}-active`);
    const previousPageTheme = document.documentElement.getAttribute('data-page-theme');
    const app = document.createElement('div');
    app.id = APP_ID;
    app.classList.add('coral-text-base');
    host.replaceChildren(app);
    const template = document.createElement('template');
    template.innerHTML = playgroundMarkup;
    const collection = template.content.querySelector('#playground-collection')!;
    const slider = template.content.querySelector('#playground-slider')!;
    collection.querySelectorAll(':scope > coral-pictorial').forEach(card => collection.append(card.cloneNode(true)));
    for (const card of collection.children) {
        const slide = template.content.ownerDocument.createElement('coral-slide');
        slide.append(card.cloneNode(true));
        slider.append(slide);
    }
    const headerBubble = template.content.querySelector<HTMLElement>('coral-bubble[teleport-to]');
    headerBubble?.removeAttribute('teleport-to');
    app.replaceChildren(template.content);
    const restoreTheme = setupPageTheme(app, previousPageTheme);
    setupPlayground(app);
    hydrateInteractiveProps(app);
    const cancelHeaderPlacement = import.meta.env.DEV ? placeHeaderBubble(headerBubble) : undefined;
    (globalThis as PlaygroundWindow).__coralliumPlaygroundCleanup__ = () => {
        stopPreview?.();
        cancelHeaderPlacement?.();
        restoreTheme();
        document.getElementById(APP_ID)?.remove();
        document.getElementById(APP_STYLE_ID)?.remove();
        document.getElementById(PAGE_STYLE_ID)?.remove();
        document.documentElement.classList.remove(`${APP_ID}-active`);
        document.body.classList.remove(`${APP_ID}-active`);
    };
    return [app];
}

function placeHeaderBubble(bubble: HTMLElement | null) {
    if (!bubble) return;
    const selectors = [
        '.header-mobile [class*="HeaderMobile_rightGroup__"]',
        '[class*="HeaderTopBar_iconContainer__"]',
    ];
    let target: HTMLElement | undefined;
    const place = () => {
        const next = Array.from(document.querySelectorAll<HTMLElement>(selectors.join(','))).find(element => {
            const rect = element.getBoundingClientRect();
            return rect.width > 0 && rect.height > 0 && getComputedStyle(element).visibility === 'visible';
        });
        if (next !== target) {
            target?.removeAttribute('data-playground-bubble-target');
            target = next;
            if (target) {
                target.setAttribute('data-playground-bubble-target', '');
                bubble.setAttribute('teleport-to', '[data-playground-bubble-target]');
            } else {
                bubble.removeAttribute('teleport-to');
            }
        }
        // Coral can append more controls after the initial teleport.
        if (target && bubble.parentElement === target && bubble.nextElementSibling) target.append(bubble);
    };
    const observer = new MutationObserver(records => {
        if (!target?.isConnected || records.some(record => record.target === target)) place();
    });
    observer.observe(document.documentElement, {
        childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style', 'hidden'],
    });
    window.addEventListener('resize', place);
    place();
    return () => {
        observer.disconnect();
        window.removeEventListener('resize', place);
        target?.removeAttribute('data-playground-bubble-target');
    };
}

function ensureStyleTag(styleId: string, content: string) {
    if (document.getElementById(styleId)) {
        return;
    }

    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = content;
    document.head.append(style);
}

function setupPageTheme(app: HTMLElement, previousTheme: string | null) {
    const root = document.documentElement;
    const select = app.querySelector<HTMLSelectElement>('[data-page-theme]')!;
    select.value = previousTheme === 'dark' || (previousTheme !== 'light' && root.classList.contains('dark')) ? 'dark' : 'light';
    const update = () => root.setAttribute('data-page-theme', select.value);
    select.addEventListener('change', update);
    update();
    return () => {
        if (previousTheme === null) root.removeAttribute('data-page-theme');
        else root.setAttribute('data-page-theme', previousTheme);
    };
}

function setupPlayground(app: HTMLElement) {
    const nav = app.querySelector('[data-playground-nav]');
    app.querySelectorAll<HTMLElement>('.playground-section').forEach(section => {
        const link = document.createElement('a');
        link.className = 'coral-text-base';
        link.href = `#${section.id}`;
        link.textContent = section.querySelector('h2')?.textContent ?? section.id;
        link.addEventListener('click', event => {
            event.preventDefault();
            section.scrollIntoView({ block: 'start' });
        });
        nav?.append(link);

        const controls = Array.from(section.children).filter(element =>
            element.matches('label.playground-control') ||
            (element.matches('.playground-inline') && element.querySelector('select'))
        );
        if (controls.length) {
            const toolbar = document.createElement('div');
            toolbar.className = 'playground-toolbar';
            controls[0].before(toolbar);
            toolbar.append(...controls);
        }
    });

    app.querySelectorAll<HTMLInputElement>('[data-preview-parts]').forEach(input => {
        input.addEventListener('change', () => {
            input.closest('.playground-section')?.classList.toggle('parts-customized', input.checked);
        });
    });
}

function hydrateInteractiveProps(app: HTMLElement) {
    type PlaygroundPopup = HTMLElement & { show(): Promise<void>; hide(): void };
    const popups = new Map(Array.from(app.querySelectorAll<PlaygroundPopup>('coral-popup'), popup => [popup.id, popup]));
    app.querySelectorAll<HTMLElement>('[data-popup-open]').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const popup = popups.get(trigger.dataset.popupOpen ?? '');
            void popup?.show?.();
        });
    });
    app.querySelectorAll<HTMLElement>('[data-popup-close]').forEach(trigger => {
        trigger.addEventListener('click', () => trigger.closest<PlaygroundPopup>('coral-popup')?.hide?.());
    });
    app.querySelectorAll('coral-popup').forEach(popup => {
        popup.addEventListener('show', () => {
            const status = app.querySelector('[data-popup-status]');
            if (status) status.textContent = `Событие show: ${popup.id}`;
        });
    });
    app.querySelectorAll<HTMLElement>('[data-timer-relative]').forEach(timer => {
        timer.setAttribute('timer', new Date(Date.now() + Number(timer.dataset.timerRelative) * 1000).toISOString());
    });
    type PlaygroundPager = HTMLElement & {
        itemsState: number[];
        scrollState: { visibleFraction: number; shiftFraction: number };
    };
    app.querySelectorAll<PlaygroundPager>('[data-playground-pager="discrete"]').forEach(pager => {
        const count = Number(pager.dataset.pagerCount ?? 4);
        let selected = 0;
        const select = (index: number) => {
            selected = Math.max(0, Math.min(count - 1, index));
            pager.itemsState = Array.from({ length: count }, (_, i) => i === selected ? 1 : 0);
        };
        pager.addEventListener('select', event => select((event as CustomEvent<[number]>).detail[0]));
        pager.addEventListener('step', event => {
            const [direction] = (event as CustomEvent<['prev' | 'next']>).detail;
            select(selected + (direction === 'next' ? 1 : -1));
        });
        select(0);
    });
    app.querySelectorAll<HTMLInputElement>('[data-playground-progress]').forEach(input => {
        const pager = app.querySelector<PlaygroundPager>(`#${input.dataset.playgroundProgress}`);
        const update = () => {
            if (pager) pager.scrollState = { visibleFraction: 0.4, shiftFraction: Number(input.value) / 100 * 0.6 };
        };
        input.addEventListener('input', update);
        update();
    });
    const demoTargets = (id: string | undefined): HTMLElement[] => {
        const preview = id ? app.querySelector<HTMLElement>(`#${id}`) : null;
        if (!preview) return [];
        return preview.tagName.startsWith('CORAL-') ? [preview] : Array.from(preview.querySelectorAll<HTMLElement>('[data-preview-themed]'));
    };
    app.querySelectorAll<HTMLSelectElement>('[data-demo-target]').forEach(select => {
        select.addEventListener('change', () => {
            const attribute = select.dataset.demoAttr!;
            demoTargets(select.dataset.demoTarget).forEach(target => {
                if (attribute === 'loop') target.toggleAttribute('loop', select.value === 'on');
                else target.setAttribute(attribute, select.value);
            });
        });
    });
}
