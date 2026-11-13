import './lib/index.ts';
import playgroundMarkup from './playground.html?raw';
import * as tokens from './styling/figma-vars.js';

type PlaygroundWindow = typeof globalThis & {
    __coralliumPlaygroundCleanup__?: () => void;
};

const PLAYGROUND_PATH = '/monkey';
const HOST_ID = 'monkey-app';
const APP_ID = 'corallium-playground-app';
const APP_STYLE_ID = `${APP_ID}-styles`;
const PAGE_STYLE_ID = `${APP_ID}-page-styles`;

if (!isPlaygroundRoute()) {
    throw new Error(`Corallium playground must run only on ${PLAYGROUND_PATH}`);
}
const appStyles = `
    #${APP_ID} {
        display: grid;
        min-width: 0;
        color: var(--playground-text);
    }

    #${APP_ID} .playground-section {
        display: grid;
        gap: 16px;
        border-top: 1px solid #cbd5e1;
    }

    #${APP_ID} .playground-text-sample {
        display: grid;
        gap: 12px;
        min-width: 0;
        padding: 16px;
        border: 1px solid #cbd5e1;
        border-radius: 12px;
        background: var(--playground-surface);
    }

    #${APP_ID} .playground-text-sample p {
        min-width: 0;
        overflow-wrap: anywhere;
    }

    #${APP_ID} .playground-text-sample .playground-text-metadata {
        color: var(--playground-muted);
    }

    #${APP_ID} .playground-inline {
        display: flex;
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
    #${APP_ID} .playground-control { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
    #${APP_ID} .playground-control select {
        padding: 8px; border: 1px solid #94a3b8;
        border-radius: 8px; background: var(--playground-surface); color: var(--playground-text); max-width: 100%;
    }
    #${APP_ID} .playground-control input { accent-color: #006db3; }
    #${APP_ID} .playground-header { display: grid; gap: 16px; }
    #${APP_ID} .playground-nav { display: flex; flex-wrap: wrap; gap: 8px; }
    #${APP_ID} .playground-nav a {
        padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;
        color: var(--playground-text); background: var(--playground-surface); text-decoration: none;
    }
    #${APP_ID} .playground-nav a:hover { background: var(--playground-surface); }
    #${APP_ID} .playground-parts { min-width: 0; color: var(--playground-text); }
    #${APP_ID} .playground-parts summary { cursor: pointer; }
    #${APP_ID} .playground-parts .playground-control { margin-top: 16px; }
    #${APP_ID} .playground-parts pre {
        margin: 16px 0 0; padding: 16px; border-radius: 8px;
        background: var(--playground-surface); color: var(--playground-text); white-space: pre-wrap; overflow-wrap: anywhere;
    }
    #${APP_ID} .parts-customized coral-bubble::part(trigger) { border-radius: 12px; outline: 2px solid #b45309; }
    #${APP_ID} .parts-customized coral-nav-button::part(button) { border-radius: 8px; outline: 2px solid #b45309; }
    #${APP_ID} .parts-customized coral-slider::part(nav-button) { border-radius: 8px; outline: 2px solid #b45309; }
    #${APP_ID} .parts-customized coral-slider::part(pager-dot) { width: 16px; height: 16px; border-radius: 4px; }
    #${APP_ID} .playground-scroll { overflow-x: auto; }
    #${APP_ID} .playground-tile { box-sizing: border-box; min-height: 160px; padding: 24px; background: var(--playground-surface); border: 1px solid #d9d9d9; border-radius: 16px; color: var(--playground-text); }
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

mount();

function isPlaygroundRoute() {
    const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
    return pathname === PLAYGROUND_PATH;
}

function mount() {
    ensureStyleTag(APP_STYLE_ID, appStyles);
    ensureStyleTag(PAGE_STYLE_ID, pageStyles);
    document.documentElement.classList.add(`${APP_ID}-active`);
    document.body.classList.add(`${APP_ID}-active`);
    const previousPageTheme = document.documentElement.getAttribute('data-page-theme');
    const app = ensureAppRoot();
    const template = document.createElement('template');
    template.innerHTML = playgroundMarkup;
    const headerBubble = template.content.querySelector<HTMLElement>('coral-bubble[teleport-to]');
    headerBubble?.removeAttribute('teleport-to');
    app.replaceChildren(template.content);
    const restoreTheme = setupPageTheme(app, previousPageTheme);
    setupPlayground(app);
    hydrateInteractiveProps(app);
    const cancelHeaderPlacement = placeHeaderBubble(headerBubble);
    (globalThis as PlaygroundWindow).__coralliumPlaygroundCleanup__ = () => {
        cancelHeaderPlacement();
        restoreTheme();
        document.getElementById(APP_ID)?.remove();
        document.getElementById(APP_STYLE_ID)?.remove();
        document.getElementById(PAGE_STYLE_ID)?.remove();
        document.documentElement.classList.remove(`${APP_ID}-active`);
        document.body.classList.remove(`${APP_ID}-active`);
    };
}

function placeHeaderBubble(bubble: HTMLElement | null) {
    let observer: MutationObserver | undefined;
    const place = () => {
        if (!bubble?.isConnected) return false;
        const selectors = [
            '.header-mobile [class*="HeaderMobile_rightGroup__"]',
            '[class*="HeaderTopBar_iconContainer__"]',
        ];
        for (const selector of selectors) {
            const target = Array.from(document.querySelectorAll<HTMLElement>(selector)).find(element => {
                const rect = element.getBoundingClientRect();
                return rect.width > 0 && rect.height > 0 && getComputedStyle(element).visibility === 'visible';
            });
            if (!target) continue;
            observer?.disconnect();
            bubble.setAttribute('teleport-to', selector);
            return true;
        }
        return false;
    };
    if (bubble && !place()) {
        observer = new MutationObserver(place);
        observer.observe(document.documentElement, {
            childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style', 'hidden'],
        });
    }
    return () => observer?.disconnect();
}

function ensureAppRoot() {
    let app = document.getElementById(APP_ID);
    if (!app) {
        const host = document.getElementById(HOST_ID);
        if (!host) {
            throw new Error(`Corallium playground host #${HOST_ID} not found`);
        }
        app = document.createElement('div');
        app.id = APP_ID;
        host.replaceChildren(app);
    }
    app.classList.add('coral-body');
    return app;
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
    setupTypographySamples(app);
    const nav = app.querySelector('[data-playground-nav]');
    app.querySelectorAll<HTMLElement>('.playground-section').forEach(section => {
        const link = document.createElement('a');
        link.className = 'coral-body';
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

function setupTypographySamples(app: HTMLElement) {
    const samples = app.querySelector('[data-typography-samples]');
    const textStyles = [
        ['text_style_heading_1', 'coral-h1'],
        ['text_style_heading_2', 'coral-h2'],
        ['text_style_heading_3', 'coral-h3'],
        ['text_style_heading_4', 'coral-h4'],
        ['text_style_heading_5', 'coral-h5'],
        ['text_style_heading_6', 'coral-h6'],
        ['text_style_body', 'coral-body'],
        ['text_style_body_medium', 'coral-body-medium'],
        ['text_style_body_semibold', 'coral-body-strong'],
        ['text_style_body_bold', 'coral-body-bold'],
        ['text_style_body_extrabold', 'coral-body-extrabold'],
        ['text_style_btn_500', 'coral-btn-500'],
        ['text_style_btn_600', 'coral-btn-600'],
        ['text_style_tabs_400', 'coral-tabs-400'],
        ['text_style_tabs_600', 'coral-tabs-600'],
        ['text_style_label', 'coral-label'],
        ['text_style_kv_title_l', 'coral-display-l'],
        ['text_style_kv_title_m', 'coral-display-m'],
        ['text_style_kv_title_s', 'coral-display-s'],
        ['text_style_kv_placeholder_l', 'coral-kv-placeholder-l'],
        ['text_style_kv_placeholder_m', 'coral-kv-placeholder-m'],
        ['text_style_kv_subline_l', 'coral-kv-subline-l'],
        ['text_style_kv_subline_m', 'coral-kv-subline-m'],
        ['text_style_compact', 'coral-compact'],
        ['text_style_caption', 'coral-caption'],
        ['text_style_trigger', 'coral-trigger'],
        ['text_style_small', 'coral-small'],
        ['text_style_title_compact', 'coral-title-compact'],
        ['text_style_bubble_label', 'coral-bubble-label'],
        ['text_style_popup_title', 'coral-popup-title'],
        ['text_style_timer_value_m', 'coral-timer-value-m'],
        ['text_style_timer_value_l', 'coral-timer-value-l'],
        ['text_style_button', 'coral-button'],
        ['text_style_action_compact', 'coral-action-compact'],
    ] as const;
    for (const [name, className] of textStyles) {
        const style = tokens[name];
        const sample = document.createElement('div');
        sample.className = 'playground-text-sample';
        const metadata = document.createElement('p');
        metadata.className = 'playground-text-metadata coral-body';
        metadata.textContent = `${name} · ${style.fontSize} / ${style.lineHeight} · вес ${style.fontWeight} · интервал букв ${style.letterSpacing} · ${style.fontFamily}`;
        const text = document.createElement('p');
        text.textContent = 'Путешествия к морю';
        text.className = className;
        sample.append(metadata, text);
        samples?.append(sample);
    }
}

function hydrateInteractiveProps(app: HTMLElement) {
    type PlaygroundPopup = HTMLElement & { show(): Promise<void>; hide(): void };
    const popups = new Map(Array.from(app.querySelectorAll<PlaygroundPopup>('coral-popup'), popup => [popup.id, popup]));
    app.querySelectorAll<HTMLElement>('[data-popup-open]').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const popup = popups.get(trigger.dataset.popupOpen ?? '');
            void popup?.show();
        });
    });
    app.querySelectorAll<HTMLElement>('[data-popup-close]').forEach(trigger => {
        trigger.addEventListener('click', () => trigger.closest<PlaygroundPopup>('coral-popup')?.hide());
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
