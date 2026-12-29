import { html, nothing, unsafeCSS } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { createPageScrollToggler } from '@lib/scroll-lock';
import styles from '@components/CoralPopup/styles/index.less?inline';
import { ThemedElement } from '@lib/theme';
import { connectAutoShow } from './popup-auto';

@customElement('coral-popup')
export class CoralPopup extends ThemedElement {
    static styles = unsafeCSS(styles);
    /** Задержка автоматического показа в миллисекундах. Для показа нужен уникальный id. */
    @property({ attribute: 'auto-show', reflect: true }) accessor autoShow: string | undefined;
    /** CSS-селекторы элементов, исчезновения которых ждёт окно перед автоматическим показом. */
    @property({ attribute: 'guard-selectors', reflect: true }) accessor guardSelectors: string | undefined;
    /** Время бездействия в миллисекундах, после которого начинается новый сеанс. */
    @property({ attribute: 'session-timeout', reflect: true, useDefault: true }) accessor sessionTimeout = '1800000';
    /** Доступное название для программ чтения с экрана. */
    @property({ reflect: true }) accessor label: string | undefined;
    /** Вариант содержимого окна. Для текстового предложения выберите text. */
    @property({ reflect: true, useDefault: true }) accessor variant: 'default' | 'text' = 'default';
    /** Кнопка закрытия. В режиме auto у текстового окна появляется надпись «Закрыть», у обычного — крестик. */
    @property({ attribute: 'close-variant', reflect: true, useDefault: true }) accessor closeVariant: 'auto' | 'icon' | 'text' = 'auto';
    @state() private accessor mounted = false;
    @query('dialog') private accessor dialog!: HTMLDialogElement | null;
    @query('.popup-dialog') private accessor panel!: HTMLElement | null;
    private readonly scrollLock = createPageScrollToggler();
    private auto?: ReturnType<typeof connectAutoShow>;
    private visible = false;
    private keyboard = false;
    private request = 0;
    private readonly key = () => { this.keyboard = true; };
    private readonly pointer = () => { this.keyboard = false; };

    protected get inheritParentTheme() { return false; }

    connectedCallback() {
        super.connectedCallback();
        document.addEventListener('keydown', this.key, true);
        document.addEventListener('pointerdown', this.pointer, true);
    }

    protected updated(changed: Map<PropertyKey, unknown> = new Map()) {
        super.updated();
        if (!this.isConnected || (this.auto && !changed.has('autoShow') && !changed.has('sessionTimeout'))) return;
        this.auto?.disconnect();
        const host = this;
        this.auto = connectAutoShow(this, {
            host,
            get visible() { return host.visible; },
            get mounted() { return host.mounted; },
            isDisposed: () => !this.isConnected,
            show: () => this.openDialog(),
            hide: () => this.hide()
        });
    }

    disconnectedCallback() {
        this.auto?.disconnect();
        this.auto = undefined;
        ++this.request;
        this.visible = false;
        this.unmount();
        document.removeEventListener('keydown', this.key, true);
        document.removeEventListener('pointerdown', this.pointer, true);
        super.disconnectedCallback();
    }

    show() {
        this.auto?.finish?.(false);
        this.auto?.cancel();
        return this.openDialog();
    }

    private async openDialog() {
        if (!this.isConnected || this.mounted) return;
        const request = ++this.request;
        this.mounted = true;
        await this.updateComplete;
        if (request !== this.request || !this.isConnected || !this.dialog) return;
        this.visible = true;
        this.dialog.showModal();
        this.scrollLock.disablePageScroll();
        void this.transition(true, request);
        this.dispatchEvent(new CustomEvent('show', { detail: [{ id: this.id }] }));
    }

    hide() {
        this.auto?.finish?.(false);
        if (!this.mounted) return;
        if (!this.visible) {
            if (!this.dialog?.open) {
                ++this.request;
                this.unmount();
            }
            return;
        }
        this.visible = false;
        void this.transition(false, ++this.request);
    }

    private unmount() {
        this.dialog?.close();
        this.mounted = false;
        this.scrollLock.enablePageScroll();
    }

    private async transition(enter: boolean, request: number) {
        const panel = this.panel;
        if (!panel) return;
        const backdrop = this.renderRoot.querySelector<HTMLElement>('.popup-backdroppo')!;
        const phase = enter ? 'enter' : 'leave';
        const elements = [[panel, 'dialog'], [backdrop, 'backdrop']] as const;
        for (const [element, prefix] of elements) {
            element.classList.remove(`${prefix}-fade-enter-active`);
            if (this.keyboard) {
                element.classList.remove(`${prefix}-fade-enter-from`);
                continue;
            }
            element.classList.add(`${prefix}-fade-${phase}-active`);
        }
        if (!this.keyboard) {
            // Commit the starting style before switching to the transition target.
            void panel.offsetWidth;
            for (const [element, prefix] of elements) {
                element.classList.remove(`${prefix}-fade-enter-from`);
                if (!enter) element.classList.add(`${prefix}-fade-leave-to`);
            }
            const transitions = (panel.getAnimations?.() ?? []).filter(animation =>
                animation instanceof CSSTransition && ['opacity', 'transform'].includes(animation.transitionProperty));
            await Promise.allSettled(transitions.map(animation => animation.finished));
        }
        if (request !== this.request) return;
        if (!enter) {
            this.unmount();
            return;
        }
        for (const [element, prefix] of elements) element.classList.remove(`${prefix}-fade-enter-active`);
        const rendered = panel.checkVisibility?.({ checkOpacity: true, checkVisibilityCSS: true })
            ?? panel.getClientRects().length > 0;
        this.auto?.finish?.(!!this.dialog?.open && rendered && !document.hidden && this.visible
            && this.isConnected && !this.closest('[inert]') && getComputedStyle(panel).pointerEvents !== 'none');
    }

    private closeClick() {
        this.hide();
        this.dispatchEvent(new CustomEvent('close-click', { detail: [{ id: this.id, reason: 'button' }] }));
    }

    protected render() {
        if (!this.mounted) return nothing;
        const textClose = this.closeVariant === 'text' || (this.closeVariant !== 'icon' && this.variant === 'text');
        return html`<dialog class="popup-modal" aria-label=${this.label ?? nothing}
            @cancel=${(event: Event) => { event.preventDefault(); this.hide(); }}>
            <div class="popup-backdroppo backdrop-fade-enter-from"></div>
            <div part="popup-body" class="popup-body ${classMap({ dark: this.dark, 'popup-body-text': textClose })}"
                @click=${(event: MouseEvent) => { if (event.target === event.currentTarget) this.hide(); }}>
                <div class="popup-dialog dialog-fade-enter-from" part="popup-dialog">
                    ${textClose ? html`<coral-button size="small" trait="pale" theme=${this.dark ? 'dark' : 'light'}>
                        <button class="popup-close-text" part="popup-close" type="button" @click=${this.closeClick}>Закрыть</button>
                    </coral-button>` : html`<button class="popup-close" part="popup-close" type="button"
                        @click=${this.closeClick} aria-label="Закрыть">
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                            <path d="M14.6666 1.3335L1.33331 14.6668" stroke="currentColor"/>
                            <path d="M1.33329 1.3335L14.6666 14.6668" stroke="currentColor"/>
                        </svg>
                    </button>`}
                    <div class="popup-visual">
                        <slot name="visual" part="visual"></slot><slot name="erid" part="erid"></slot>
                    </div>
                    <div class="popup-content" part="popup-content">
                        <slot></slot><slot name="headline"></slot><slot name="subline"></slot>
                        <slot name="benefit"></slot><slot name="action"></slot><slot name="attention"></slot>
                    </div>
                </div>
            </div>
        </dialog>`;
    }
}
