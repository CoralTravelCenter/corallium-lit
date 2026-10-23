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
        min-height: 260px;
        border-radius: 24px;
        overflow: hidden;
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
    type PlaygroundPopup = HTMLElement & { show(): Promise<boolean>; hide(): void };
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
    const discretePager = app.querySelector('[data-playground-pager="discrete"]') as HTMLElement & {
        itemsState?: number[];
        scrollState?: { visibleFraction: number; shiftFraction: number };
    } | null;
    if (discretePager) {
        discretePager.itemsState = [1, 0.35, 0, 0];
    }

    const continuousPager = app.querySelector('[data-playground-pager="continuous"]') as HTMLElement & {
        itemsState?: number[];
        scrollState?: { visibleFraction: number; shiftFraction: number };
    } | null;
    if (continuousPager) {
        continuousPager.scrollState = { visibleFraction: 0.4, shiftFraction: 0.25 };
    }
}
