import { html, nothing, unsafeCSS } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import '../CoralPopup/CoralPopup';
import type { CoralPopup } from '../CoralPopup/CoralPopup';
import { layoutBreakpoints } from '@/common/types';
import styles from './CoralAside.less?inline';
import { ThemedElement } from '@lib/theme';

// The city prompt and cookie notice live outside the shadow root.
const siteStyle = document.createElement('style');
siteStyle.textContent = `
    body:has([class*="DepartureCityPopup_departureCityPopup__"]) coral-aside { display: none; }
    @media (width < ${layoutBreakpoints.note}px) {
        body:has([class*="CookieAgreement_cookieAgreement__"]) coral-aside::part(trigger) { display: none; }
    }
`;
document.head.append(siteStyle);

@customElement('coral-aside')
export class CoralAside extends ThemedElement {
    static styles = unsafeCSS(styles);
    /** Доступное название для программ чтения с экрана. */
    @property({ reflect: true, useDefault: true }) accessor label = 'Предложение';
    @query('.aside') private accessor layer!: HTMLElement;
    @query('.trigger') private accessor trigger!: HTMLButtonElement;
    @query('coral-popup') private accessor popup!: CoralPopup | null;
    @state() private accessor opened = false;
    @state() private accessor keyboard = false;
    private readonly compact = matchMedia(`(width < ${layoutBreakpoints.note}px)`);
    private readonly hover = matchMedia('(hover: hover) and (pointer: fine)');
    private readonly slotsObserver = new MutationObserver(() => this.requestUpdate());
    private readonly resize = new ResizeObserver(() => {
        if (this.opened && !this.trigger.getClientRects().length) this.close();
    });
    private closeTimer?: number;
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
        this.replacing = true;
        this.requestUpdate();
        await this.updateComplete;
        this.replacing = false;
        if (!this.opened || !this.isConnected) return;
        if (this.popup) await this.popup.show();
        if (slotted?.isConnected) slotted.focus({ preventScroll: true });
        else if (!this.popup) this.trigger.focus({ preventScroll: true });
    };

    protected updated() {
        super.updated();
        if (!this.isConnected) return;
        if (this.layer.showPopover && !this.layer.matches(':popover-open')) this.layer.showPopover();
        if (this.opened) this.resize.observe(this.trigger);
        else this.resize.disconnect();
    }

    private onPopupShow() {
        // Native close also covers Escape and backdrop clicks after the exit animation.
        const popup = this.popup;
        popup?.shadowRoot?.querySelector('dialog')?.addEventListener('close', () => {
            if (popup === this.popup) this.opened = false;
        }, { once: true });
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
        void this.popup?.show();
    }

    private close() {
        this.cancelClose();
        this.popup?.hide();
        this.opened = false;
    }

    private closeAndFocus() {
        this.close();
        this.trigger.focus();
    }

    private onFocusOut(event: FocusEvent) {
        if (this.compact.matches || this.replacing) return;
        const target = event.relatedTarget;
        if (target instanceof Node && (this.contains(target) || this.shadowRoot?.contains(target))) return;
        this.close();
    }

    private onKey(event: KeyboardEvent) {
        if (this.compact.matches) return;
        this.keyboard = true;
        if (event.key !== 'Escape') return;
        event.preventDefault();
        event.stopPropagation();
        this.closeAndFocus();
    }

    private renderPanel() {
        if (this.compact.matches) {
            return html`<coral-popup id="panel" label=${this.label} theme=${this.dark ? 'dark' : 'light'}
                exportparts="popup-dialog:container, popup-close:close, visual, erid, popup-content:content"
                @show=${this.onPopupShow}>
                <slot name="visual" slot="visual"></slot>
                <slot name="erid" slot="erid"></slot>
                <slot name="headline" slot="headline"></slot>
                <slot name="subline" slot="subline"></slot>
                <slot name="action" slot="action" part="action"></slot>
            </coral-popup>`;
        }
        return html`<aside id="panel" class="panel ${classMap({ closed: !this.opened })}"
            part="container" aria-label=${this.label} aria-hidden=${String(!this.opened)} ?inert=${!this.opened}
            @mouseenter=${this.open} @mouseleave=${this.scheduleClose}>
            <div class="panel-content">
                <div class="visual" part="visual"><slot name="visual"></slot><slot name="erid" part="erid"></slot></div>
                <div class="content" part="content">
                    <slot name="headline"></slot><slot name="subline"></slot>
                    ${Array.from(this.children).some(child => child.slot === 'action')
                        ? html`<div class="action" part="action"><slot name="action"></slot></div>` : nothing}
                </div>
            </div>
        </aside>`;
    }

    protected render() {
        return html`<div popover="manual" class="aside ${classMap({ dark: this.dark, 'motion-instant': this.keyboard })}"
            @keydown=${this.onKey} @pointerdown=${() => { this.keyboard = false; }} @focusout=${this.onFocusOut}>
            <button type="button" class="trigger" part="trigger" aria-label=${this.label}
                aria-expanded=${String(this.opened)} aria-haspopup=${this.compact.matches ? 'dialog' : nothing}
                aria-controls="panel" @click=${this.open} @mouseenter=${this.open} @mouseleave=${this.scheduleClose}>
                ${Array.from(this.children).some(child => child.slot === 'trigger-image')
                    ? html`<slot class="trigger-image" name="trigger-image"></slot>` : nothing}
                <slot name="trigger">Предложение</slot>
            </button>
            ${this.renderPanel()}
        </div>`;
    }
}
