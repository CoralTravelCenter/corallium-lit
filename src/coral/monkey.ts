import './lib/index.ts';
import playgroundMarkup from './playground.html?raw';
import { font_size_body, font_line_height_body } from './styling/figma-vars.js';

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
        gap: 32px;
        font-size: ${font_size_body};
        line-height: ${font_line_height_body};
    }

    #${APP_ID} .playground-section {
        display: grid;
        gap: 20px;
        border-radius: 24px;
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
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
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
        background: white;
        color: #000;
    }

    #${APP_ID} .playground-surface.dark {
        background: #24242c;
        color: white;
    }

    #${APP_ID} .playground-surface h3,
    #${APP_ID} .playground-surface h4 { margin: 0; }
    #${APP_ID} .playground-variant-name { min-width: 64px; }
    #${APP_ID} .playground-control { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
    #${APP_ID} .playground-control select { font: inherit; padding: 8px; }
    #${APP_ID} .playground-scroll { overflow-x: auto; }
    #${APP_ID} .playground-tile { box-sizing: border-box; min-height: 160px; padding: 24px; background: white; border: 1px solid #d9d9d9; border-radius: 16px; color: #000; }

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
    app.innerHTML = playgroundMarkup;
    hydrateInteractiveProps(app);
    (globalThis as PlaygroundWindow).__coralliumPlaygroundCleanup__ = () => {
        document.getElementById(APP_ID)?.remove();
        document.getElementById(APP_STYLE_ID)?.remove();
        document.getElementById(PAGE_STYLE_ID)?.remove();
        document.documentElement.classList.remove(`${APP_ID}-active`);
        document.body.classList.remove(`${APP_ID}-active`);
    };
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

function hydrateInteractiveProps(app: HTMLElement) {
    type PlaygroundPopup = HTMLElement & { show(): Promise<void>; hide(): void };
    app.querySelectorAll<HTMLElement>('[data-popup-open]').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const popup = app.querySelector<PlaygroundPopup>(`#${trigger.dataset.popupOpen}`);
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
        select.addEventListener('change', () => {
            demoTargets(select.dataset.previewTheme).forEach(preview => preview.setAttribute('theme', select.value));
            const preview = app.querySelector<HTMLElement>(`#${select.dataset.previewTheme}`);
            preview?.closest('[data-theme-surface]')?.classList.toggle('dark', select.value === 'dark');
        });
    });
}
