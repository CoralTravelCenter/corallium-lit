import { html, nothing, unsafeCSS } from 'lit';
import { html as staticHtml, literal } from 'lit/static-html.js';
import { customElement, property, query, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { createPageScrollToggler } from '@fluejs/noscroll';
import { layoutBreakpoints } from '../../../common/types';
import styles from './CoralAside/CoralAside.less?inline';
import { ThemedElement } from '../theme';

// Site modals are outside our shadow root, so their mask must hide the host.
const siteStyle = document.createElement('style');
siteStyle.textContent = 'body:has(.ant-modal-root > .ant-modal-mask:not(.ant-modal-mask-hidden)) coral-aside { display: none; }';
document.head.append(siteStyle);

@customElement('coral-aside')
export class CoralAside extends ThemedElement {
    static styles = unsafeCSS(styles);
    @property({ reflect: true, useDefault: true }) accessor label = 'Предложение';
    @query('.aside') private accessor layer!: HTMLElement;
    @query('.trigger') private accessor trigger!: HTMLButtonElement;
    @query('#panel') private accessor panel!: HTMLElement;
    @query('.close') private accessor closeButton!: HTMLButtonElement;
    @state() private accessor opened = false;
    @state() private accessor keyboard = false;
    private readonly compact = matchMedia(`(width < ${layoutBreakpoints.note}px)`);
    private readonly hover = matchMedia('(hover: hover) and (pointer: fine)');
    private readonly scrollLock = createPageScrollToggler();
    private readonly slotsObserver = new MutationObserver(() => this.requestUpdate());
    private readonly resize = new ResizeObserver(() => {
        if (this.opened && !this.trigger.getClientRects().length) this.close();
    });
    private closeTimer?: number;
    private modalFocus?: HTMLElement;
    private replacing = false;

    protected get inheritParentTheme() { return false; }

    connectedCallback() {
        super.connectedCallback();
        this.compact.addEventListener('change', this.replacePanel);
        this.slotsObserver.observe(this, { childList: true, subtree: true, attributeFilter: ['slot'] });
    }

    disconnectedCallback() {
        this.compact.removeEventListener('change', this.replacePanel);
        this.slotsObserver.disconnect();
        this.resize.disconnect();
        this.cancelClose();
        this.scrollLock.enablePageScroll();
        super.disconnectedCallback();
        queueMicrotask(() => {
            if (!this.isConnected) this.close();
        });
    }

    private readonly replacePanel = async () => {
        this.cancelClose();
        const root = this.getRootNode() as Document | ShadowRoot;
        const active = root.activeElement;
        const slotted = active instanceof HTMLElement && active !== this && this.contains(active) ? active : null;
        const restoreClose = this.closeButton?.matches(':focus');
        this.replacing = true;
        this.requestUpdate();
        await this.updateComplete;
        this.replacing = false;
        if (!this.opened || !this.isConnected) return;
        if (slotted?.isConnected) slotted.focus({ preventScroll: true });
        else if (restoreClose) this.closeButton.focus({ preventScroll: true });
    };

    protected updated() {
        super.updated();
        if (!this.isConnected) return;
        if (this.layer.showPopover && !this.layer.matches(':popover-open')) this.layer.showPopover();
        if (this.opened) this.resize.observe(this.trigger);
        else this.resize.disconnect();
        if (this.opened && this.compact.matches) this.scrollLock.disablePageScroll();
        else this.scrollLock.enablePageScroll();
        const dialog = this.panel;
        if (!(dialog instanceof HTMLDialogElement)) return;
        if (!this.opened) {
            if (dialog.open) dialog.close();
            return;
        }
        if (dialog.open && dialog.matches(':modal')) return;
        const target = this.modalFocus;
        if (dialog.open) dialog.close();
        dialog.showModal();
        if (target?.isConnected && (dialog.contains(target) || this.contains(target))) target.focus({ preventScroll: true });
    }

    private cancelClose() { clearTimeout(this.closeTimer); }

    private scheduleClose() {
        if (this.compact.matches) return;
        this.cancelClose();
        this.closeTimer = window.setTimeout(() => {
            if (!this.matches(':focus-within')) this.close();
        }, 100);
    }

    private open(event: MouseEvent) {
        if (event.type === 'mouseenter' && (this.compact.matches || !this.hover.matches)) return;
        this.keyboard = event.type === 'click' && event.detail === 0;
        this.cancelClose();
        this.opened = true;
    }

    private close() {
        this.cancelClose();
        this.opened = false;
        this.modalFocus = undefined;
    }

    private closeAndFocus() {
        this.close();
        if (this.panel instanceof HTMLDialogElement) this.panel.close();
        this.trigger.focus();
    }

    private onFocusOut(event: FocusEvent) {
        if (this.compact.matches || this.replacing) return;
        const target = event.relatedTarget;
        if (target instanceof Node && (this.contains(target) || this.shadowRoot?.contains(target))) return;
        this.close();
    }

    private onPanelClick(event: MouseEvent) {
        if (!(this.panel instanceof HTMLDialogElement) || event.target !== this.panel) return;
        const { left, right, top, bottom } = this.panel.getBoundingClientRect();
        if (event.clientX < left || event.clientX >= right || event.clientY < top || event.clientY >= bottom) this.closeAndFocus();
    }

    private onKey(event: KeyboardEvent) {
        this.keyboard = true;
        if (event.key !== 'Escape') return;
        event.preventDefault();
        event.stopPropagation();
        this.closeAndFocus();
    }

    private renderPanel() {
        const tag = this.compact.matches ? literal`dialog` : literal`aside`;
        const classes = classMap({ sheet: this.compact.matches, panel: !this.compact.matches, closed: !this.opened });
        return staticHtml`<${tag} id="panel" class=${classes} part="container" aria-label=${this.label}
            @focusin=${(event: FocusEvent) => {
                if (this.compact.matches && event.target instanceof HTMLElement) this.modalFocus = event.target;
            }}
            @cancel=${(event: Event) => { event.preventDefault(); this.closeAndFocus(); }}
            @click=${this.onPanelClick} aria-hidden=${String(!this.opened)} ?inert=${!this.opened}
            @mouseenter=${this.open} @mouseleave=${this.scheduleClose}>
            <button type="button" class="close" part="close" aria-label="Закрыть" @click=${this.closeAndFocus}>
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M14.6666 1.3335L1.33331 14.6668M1.33329 1.3335L14.6666 14.6668" stroke="currentColor"/>
                </svg>
            </button>
            <div class="panel-content">
                <div class="visual" part="visual"><slot name="visual"></slot><slot name="erid" part="erid"></slot></div>
                <div class="content" part="content">
                    <slot name="headline"></slot><slot name="subline"></slot>
                    ${Array.from(this.children).some(child => child.slot === 'action')
                        ? html`<div class="action" part="action"><slot name="action"></slot></div>` : nothing}
                </div>
            </div>
        </${tag}>`;
    }

    protected render() {
        return html`<div popover="manual" class="aside ${classMap({ dark: this.dark, 'motion-instant': this.keyboard })}"
            @keydown=${this.onKey} @pointerdown=${() => { this.keyboard = false; }} @focusout=${this.onFocusOut}>
            <button type="button" class="trigger" part="trigger" aria-label=${this.label}
                aria-expanded=${String(this.opened)} aria-haspopup=${this.compact.matches ? 'dialog' : nothing}
                aria-controls="panel" @click=${this.open} @mouseenter=${this.open} @mouseleave=${this.scheduleClose}>
                <slot name="trigger">Предложение</slot>
            </button>
            ${this.renderPanel()}
        </div>`;
    }
}
