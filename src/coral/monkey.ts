import './lib/index.ts';
import playgroundMarkup from './playground.html?raw';
import { font_size_body, font_line_height_body } from './styling/figma-vars.js';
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
        --playground-section-gap: ${tokens.padding_x_x_x_l};
        gap: var(--playground-section-gap);
        min-width: 0;
        color: #172b45;
        font-size: ${font_size_body};
        line-height: ${font_line_height_body};
    }

    #${APP_ID} .playground-section {
        position: relative;
        display: grid;
        gap: 16px;
        min-width: 0;
        padding-top: 24px;
        border-top: 1px solid #cbd5e1;
        scroll-margin-top: 24px;
    }

    #${APP_ID} .playground-section + .playground-section::before {
        content: '';
        position: absolute;
        top: calc(-1 * var(--playground-section-gap) - 1px);
        left: 0;
        right: 0;
        height: var(--playground-section-gap);
        background: repeating-linear-gradient(135deg, #0092d01a 0 6px, #0092d033 6px 12px);
        pointer-events: none;
    }

    #${APP_ID} .playground-gap-label {
        margin: 0;
        color: #174e78;
        font-size: ${font_size_body};
        line-height: ${font_line_height_body};
        overflow-wrap: anywhere;
    }

    #${APP_ID} .playground-text-sample {
        display: grid;
        gap: 12px;
        min-width: 0;
        padding: 16px;
        border: 1px solid #cbd5e1;
        border-radius: 12px;
        background: white;
    }

    #${APP_ID} .playground-text-sample p {
        margin: 0;
        min-width: 0;
        overflow-wrap: anywhere;
    }

    #${APP_ID} .playground-text-sample .playground-text-metadata {
        font-size: ${font_size_body};
        line-height: ${font_line_height_body};
        color: #516079;
    }

    #${APP_ID} .playground-section > h2,
    #${APP_ID} .playground-section > p {
        margin: 0;
    }

    #${APP_ID} .playground-inline {
        display: flex;
        flex-wrap: wrap;
        gap: 16px;
        align-items: center;
    }

    #${APP_ID} .playground-grid {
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

    #${APP_ID} .playground-surface {
        display: grid;
        gap: 16px;
        padding: 24px;
        border-radius: 24px;
        min-width: 0;
        background: white;
        color: #000;
    }

    #${APP_ID} .playground-surface.dark {
        background: #24242c;
        color: white;
    }

    #${APP_ID} #playground-overlays {
        container: coral-bubble-placement / inline-size;
    }

    #${APP_ID} .playground-surface.playground-inline { display: flex; }

    #${APP_ID} .playground-surface h3,
    #${APP_ID} .playground-surface h4 { margin: 0; }
    #${APP_ID} .playground-variant-name { min-width: 64px; }
    #${APP_ID} .playground-toolbar { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; }
    #${APP_ID} .playground-control { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
    #${APP_ID} .playground-control select {
        font: inherit; padding: 8px; border: 1px solid #94a3b8;
        border-radius: 8px; background: #fff; color: #172b45; max-width: 100%;
    }
    #${APP_ID} .playground-control input { accent-color: #006db3; }
    #${APP_ID} .playground-header { display: grid; gap: 16px; }
    #${APP_ID} .playground-header h1,
    #${APP_ID} .playground-header p { margin: 0; }
    #${APP_ID} .playground-nav { display: flex; flex-wrap: wrap; gap: 8px; }
    #${APP_ID} .playground-nav a {
        padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;
        color: #174e78; background: #fff; text-decoration: none;
    }
    #${APP_ID} .playground-nav a:hover { background: #e8f4fc; }
    #${APP_ID} .playground-parts { min-width: 0; color: #334155; }
    #${APP_ID} .playground-parts summary { cursor: pointer; }
    #${APP_ID} .playground-parts .playground-control { margin-top: 16px; }
    #${APP_ID} .playground-parts pre {
        margin: 16px 0 0; padding: 16px; border-radius: 8px;
        background: #e8edf4; color: #172b45; white-space: pre-wrap; overflow-wrap: anywhere;
    }
    #${APP_ID} .parts-customized coral-bubble::part(trigger) { border-radius: 12px; outline: 2px solid #b45309; }
    #${APP_ID} .parts-customized coral-nav-button::part(button) { border-radius: 8px; outline: 2px solid #b45309; }
    #${APP_ID} .parts-customized coral-slider::part(nav-button) { border-radius: 8px; outline: 2px solid #b45309; }
    #${APP_ID} .parts-customized coral-slider::part(pager-dot) { width: 16px; height: 16px; border-radius: 4px; }
    @media (max-width: 600px) {
        #${APP_ID} .playground-surface { padding: 16px; border-radius: 16px; }
    }
    #${APP_ID} .playground-scroll { overflow-x: auto; }
    #${APP_ID} .playground-tile { box-sizing: border-box; min-height: 160px; padding: 24px; background: white; border: 1px solid #d9d9d9; border-radius: 16px; color: #000; }
    #${APP_ID} .playground-benefit-examples { display: flex; flex-wrap: wrap; gap: 24px; }
    #${APP_ID} .playground-benefit-examples > coral-benefit { flex: 1 1 272px; }
    #${APP_ID} .playground-page-demo { display: block; }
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
        color: #516079;
        font-size: ${font_size_body};
        line-height: ${font_line_height_body};
    }
`;

const pageStyles = `
    html.${APP_ID}-active [class*="HeaderTopBar_headerLimitedContainer__"] {
        container: coral-bubble-header / inline-size;
    }

    html.${APP_ID}-active {
        background: #f5f7fb;
    }

    body.${APP_ID}-active {
        margin: 0;
        min-height: 100vh;
        background:
            radial-gradient(circle at top left, rgba(255, 255, 255, 0.9), transparent 38%),
            linear-gradient(180deg, #f5f7fb 0%, #ebf0f8 100%);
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
    const app = ensureAppRoot();
    const template = document.createElement('template');
    template.innerHTML = playgroundMarkup;
    const headerBubble = template.content.querySelector<HTMLElement>('coral-bubble[teleport-to]');
    headerBubble?.removeAttribute('teleport-to');
    app.replaceChildren(template.content);
    setupPlayground(app);
    hydrateInteractiveProps(app);
    const cancelHeaderPlacement = placeHeaderBubble(headerBubble);
    (globalThis as PlaygroundWindow).__coralliumPlaygroundCleanup__ = () => {
        cancelHeaderPlacement();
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

function setupPlayground(app: HTMLElement) {
    setupTypographySamples(app);
    setupSectionGap(app);
    app.querySelector<HTMLSelectElement>('[data-page-nav-offset]')?.addEventListener('change', event => {
        app.querySelector('#playground-page-nav')?.setAttribute('top-offset', (event.target as HTMLSelectElement).value);
    });
    const nav = app.querySelector('[data-playground-nav]');
    app.querySelectorAll<HTMLElement>('.playground-section').forEach(section => {
        const link = document.createElement('a');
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

    app.querySelectorAll<HTMLSelectElement>('[data-preview-theme]').forEach(select => {
        select.add(new Option('Inherit', 'inherit'));
        select.add(new Option('System', 'system'));
        const target = app.querySelector<HTMLElement>(`#${select.dataset.previewTheme}`);
        const surface = target?.closest<HTMLElement>('[data-theme-surface]');
        if (!surface) return;
        const label = document.createElement('label');
        label.className = 'playground-control';
        label.append('Фон ');
        const background = document.createElement('select');
        background.add(new Option('Светлый', 'light'));
        background.add(new Option('Тёмный', 'dark'));
        background.value = surface.classList.contains('dark') ? 'dark' : 'light';
        background.addEventListener('change', () => surface.classList.toggle('dark', background.value === 'dark'));
        label.append(background);
        select.closest('label')?.after(label);
    });

    app.querySelectorAll<HTMLInputElement>('[data-preview-parts]').forEach(input => {
        input.addEventListener('change', () => {
            input.closest('.playground-section')?.classList.toggle('parts-customized', input.checked);
        });
    });
}

function setupTypographySamples(app: HTMLElement) {
    const samples = app.querySelector('[data-typography-samples]');
    for (const [name, style] of Object.entries(tokens)) {
        if (!name.startsWith('text_style_') || typeof style !== 'object') continue;
        const sample = document.createElement('div');
        sample.className = 'playground-text-sample';
        const metadata = document.createElement('p');
        metadata.className = 'playground-text-metadata';
        metadata.textContent = `${name} · ${style.fontSize} / ${style.lineHeight} · вес ${style.fontWeight} · интервал букв ${style.letterSpacing} · ${style.fontFamily}`;
        const text = document.createElement('p');
        text.textContent = 'Путешествия к морю';
        Object.assign(text.style, style);
        sample.append(metadata, text);
        samples?.append(sample);
    }
}

function setupSectionGap(app: HTMLElement) {
    const select = app.querySelector<HTMLSelectElement>('[data-section-gap]');
    if (!select) return;
    const paddingTokens = Object.entries(tokens)
        .flatMap(([name, value]) => name.startsWith('padding_') && typeof value === 'string' ? [{ name, value }] : [])
        .sort((a, b) => parseFloat(a.value) - parseFloat(b.value));
    for (const { name, value } of paddingTokens) {
        select.add(new Option(`${value} · ${name}`, value));
    }
    select.value = tokens.padding_x_x_x_l;
    const labels = Array.from(app.querySelectorAll<HTMLElement>('.playground-section + .playground-section'), section => {
        const label = document.createElement('p');
        label.className = 'playground-gap-label';
        section.prepend(label);
        return label;
    });
    const update = () => {
        app.style.setProperty('--playground-section-gap', select.value);
        labels.forEach(label => { label.textContent = `Интервал перед секцией: ${select.value}`; });
    };
    select.addEventListener('change', update);
    update();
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
    app.querySelectorAll<HTMLSelectElement>('[data-preview-theme]').forEach(select => {
        const targets = demoTargets(select.dataset.previewTheme);
        select.addEventListener('change', () => {
            targets.forEach(preview => preview.setAttribute('theme', select.value));

        });
    });
}
