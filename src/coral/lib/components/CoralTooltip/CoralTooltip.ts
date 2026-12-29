import { html, LitElement, nothing, unsafeCSS } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import styles from './CoralTooltip.less?inline';
import copyStyles from '@components/CoralCopyButton/CoralCopyButton.less?inline';
import { createDefaults } from '@lib/defaults';

const actionSelector = 'button, a[href], input, [role="button"], [tabindex]';
const opposite = { top: 'bottom', right: 'left', bottom: 'top', left: 'right' } as const;
type Side = keyof typeof opposite;

function clamp(value: number, min: number, max: number) {
    return Math.max(min, Math.min(value, max));
}

@customElement('coral-tooltip')
export class CoralTooltip extends LitElement {
    static styles = [unsafeCSS(copyStyles), unsafeCSS(styles)];
    /** Доступное название для программ чтения с экрана. */
    @property({ reflect: true }) accessor label: string | undefined;
    /** Сторона подсказки (top, right, bottom, left) и необязательное выравнивание через дефис (start, end). */
    @property({ reflect: true, useDefault: true }) accessor placement = 'bottom-end';
    /** Доступное название панели подсказки. */
    @property({ attribute: 'panel-label', reflect: true }) accessor panelLabel: string | undefined;
    /** Текст для буфера обмена. При наличии текста появляется кнопка копирования. */
    @property({ attribute: 'copy-value', reflect: true }) accessor copyValue: string | undefined;
    /** Подпись кнопки копирования. */
    @property({ attribute: 'copy-label', reflect: true, useDefault: true }) accessor copyLabel = 'Скопировать';
    @query('.trigger') private accessor triggerWrapper!: HTMLSpanElement;
    @query('.panel') private accessor panel!: HTMLDivElement;
    @state() private accessor copyStatus = '';
    @state() private accessor copyState: 'success' | 'error' | undefined;
    private copying = false;
    private pinned = false;
    private pointerType = '';
    private openOnPointerDown = false;
    private hoverCloseTimer?: number;
    private trigger?: Element;
    private action?: HTMLElement;
    private readonly defaults = createDefaults();
    private readonly observer = new MutationObserver(() => this.updateAction());
    private readonly reposition = () => this.position();

    connectedCallback() {
        super.connectedCallback();
        this.requestUpdate();
    }

    disconnectedCallback() {
        this.cancelHoverClose();
        this.listen(false);
        this.pinned = false;
        this.observer.disconnect();
        this.defaults.disconnect();
        this.trigger = undefined;
        super.disconnectedCallback();
    }

    protected updated() {
        if (!this.isConnected) return;
        this.updateAction();
        this.position();
    }

    private updateAction() {
        if (!this.isConnected) return;
        const trigger = Array.from(this.children).find(child => child.slot === 'trigger');
        if (trigger !== this.trigger) {
            if (this.trigger) this.panel.hidePopover?.();
            this.observer.disconnect();
            if (trigger) this.observer.observe(trigger, { childList: true, subtree: true });
            this.trigger = trigger;
        }
        const element = trigger?.matches(actionSelector) && trigger instanceof HTMLElement ? trigger
            : trigger?.querySelector<HTMLElement>(actionSelector)
            ?? trigger?.shadowRoot?.querySelector<HTMLElement>(actionSelector)
            ?? (trigger instanceof HTMLElement ? trigger : trigger ? this.triggerWrapper : undefined);
        this.action = element;
        const semantics = !element?.matches('button, a[href], input');
        this.defaults.sync(element ? [{ element, attributes: {
            'aria-haspopup': 'dialog',
            'aria-expanded': String(this.isOpen()),
            role: semantics ? 'button' : null,
            tabindex: semantics ? '0' : null,
            'aria-label': semantics ? this.label || null : null
        } }] : []);
    }

    private isOpen() {
        return typeof this.panel.showPopover === 'function' && this.panel.matches(':popover-open');
    }

    private listen(open: boolean) {
        for (const type of ['scroll', 'resize']) {
            if (open) window.addEventListener(type, this.reposition, { capture: true, passive: true });
            else window.removeEventListener(type, this.reposition, true);
        }
    }

    private onToggle() {
        const open = this.isConnected && this.isOpen();
        this.listen(open);
        this.updateAction();
        if (open) this.position();
        else {
            this.pinned = false;
            this.copyStatus = '';
        }
    }

    private cancelHoverClose() {
        clearTimeout(this.hoverCloseTimer);
    }

    private position() {
        const target = this.action?.getClientRects().length ? this.action : this.triggerWrapper;
        const popup = this.panel;
        if (!target || !this.isOpen()) return;

        const gap = 8;
        const anchor = target.getBoundingClientRect();
        const { clientWidth, clientHeight } = target.ownerDocument.documentElement;
        const [requestedSide, align] = /^(top|right|bottom|left)(?:-(start|end))?$/.test(this.placement)
            ? this.placement.split("-") : ["bottom", "end"];
        const preferred = requestedSide as Side;
        const vertical = preferred === "top" || preferred === "bottom";
        const available = {
            top: anchor.top - 2 * gap,
            right: clientWidth - anchor.right - 2 * gap,
            bottom: clientHeight - anchor.bottom - 2 * gap,
            left: anchor.left - 2 * gap,
        };
        popup.style.removeProperty("--available-height");
        popup.style.removeProperty("--available-width");
        const naturalSize = vertical ? popup.offsetHeight : popup.offsetWidth;
        const alternative = opposite[preferred];
        const side = naturalSize > available[preferred] && available[alternative] > available[preferred]
            ? alternative : preferred;
        popup.style.setProperty("--available-height", `${Math.max(0, vertical ? available[side] : clientHeight - 2 * gap)}px`);
        if (!vertical) popup.style.setProperty("--available-width", `${Math.max(0, available[side])}px`);

        const width = popup.offsetWidth;
        const height = popup.offsetHeight;
        const rtl = vertical && getComputedStyle(target).direction === "rtl";
        const start = vertical ? anchor.left : anchor.top;
        const end = vertical ? anchor.right : anchor.bottom;
        const crossSize = vertical ? width : height;
        const crossLimit = vertical ? clientWidth : clientHeight;
        let cross = (start + end - crossSize) / 2;
        if (align) cross = (align === "start") !== rtl ? start : end - crossSize;
        cross = clamp(cross, gap, crossLimit - crossSize - gap);

        const left = vertical ? cross : side === "left" ? anchor.left - gap - width : anchor.right + gap;
        const top = !vertical ? cross : side === "top" ? anchor.top - gap - height : anchor.bottom + gap;
        popup.style.left = `${left}px`;
        popup.style.top = `${top}px`;
        popup.style.setProperty("--arrow-offset", `${clamp((start + end) / 2 - cross, 10, crossSize - 10)}px`);
        popup.dataset.side = side;
    }

    private isDisabled() {
        return !this.action || this.action.matches(':disabled, [aria-disabled="true"]')
            || Boolean(this.trigger?.matches('[disabled], [aria-disabled="true"]'));
    }

    private onTriggerPointerDown(event: PointerEvent) {
        this.pointerType = event.pointerType;
        this.openOnPointerDown = Boolean(this.isOpen());
    }

    private onTriggerClick(event: MouseEvent) {
        if (event.defaultPrevented || this.isDisabled()) return;
        event.preventDefault();

        const popup = this.panel;
        if (!popup) return;
        this.cancelHoverClose();
        const pointerClick = event.detail > 0;
        const input = (event as PointerEvent).pointerType || this.pointerType;
        if (pointerClick && input === "mouse") {
            // A pointer click on the trigger can dismiss the native popover before click runs.
            if (this.openOnPointerDown) {
                popup.showPopover?.();
                this.position();
            }
            return;
        }

        const wasOpen = pointerClick ? this.openOnPointerDown : this.isOpen() && this.pinned;
        this.pinned = !wasOpen;
        popup.togglePopover?.(this.pinned);
        if (this.pinned) this.position();
    }

    private onTriggerKeydown(event: KeyboardEvent) {
        if (event.key === "Escape") {
            this.onEscape(event);
            return;
        }
        if (event.defaultPrevented || this.isDisabled() || (event.key !== "Enter" && event.key !== " ")) return;
        if (event.composedPath().some(element => element instanceof HTMLElement && element.matches("button, a[href], input"))) return;

        event.preventDefault();
        if (!event.repeat) this.action?.click();
    }

    private onTriggerEnter(event: PointerEvent) {
        if (event.pointerType !== "mouse" || this.isDisabled()) return;
        this.cancelHoverClose();
        this.panel?.showPopover?.();
        this.position();
    }

    private onEscape(event: KeyboardEvent) {
        if (!this.isOpen()) return;
        event.preventDefault();
        event.stopPropagation();
        this.panel.hidePopover();
        this.action?.focus();
    }

    private scheduleHoverClose(event: PointerEvent) {
        if (event.pointerType !== "mouse") return;
        this.cancelHoverClose();
        this.hoverCloseTimer = window.setTimeout(() => {
            if (!this.pinned && !this.panel?.matches(":focus-within")) this.panel?.hidePopover?.();
        }, 120);
    }

    private async copy() {
        if (!this.copyValue || this.copying) return;
        this.copying = true;
        this.copyStatus = '';
        this.copyState = undefined;
        try {
            await navigator.clipboard.writeText(this.copyValue);
            this.copyState = 'success';
            this.copyStatus = 'Скопировано';
        } catch {
            this.copyState = 'error';
            this.copyStatus = 'Не удалось скопировать';
        } finally {
            this.copying = false;
        }
    }

    protected render() {
        return html`<span class="trigger" part="trigger" @pointerdown=${this.onTriggerPointerDown}
            @click=${this.onTriggerClick} @keydown=${this.onTriggerKeydown}
            @pointerenter=${this.onTriggerEnter} @pointerleave=${this.scheduleHoverClose}>
            <slot name="trigger" @slotchange=${this.updateAction}></slot>
        </span>
        <div class="panel" part="panel" popover="auto" role="dialog"
            aria-label=${this.panelLabel || this.label || 'Подсказка'} @toggle=${this.onToggle}
            @keydown=${(e: KeyboardEvent) => { if (e.key === 'Escape') this.onEscape(e); }}
            @pointerenter=${this.cancelHoverClose} @pointerleave=${this.scheduleHoverClose}>
            <div class=${this.copyValue ? 'content with-copy' : 'content'} part="content">
                <div class="body" part="body"><slot></slot></div>
                ${this.copyValue ? html`<button type="button" class="copy-button" aria-label=${this.copyLabel}
                    data-copy-state=${this.copyState ?? nothing} @click=${this.copy}>
                    <coral-icon icon="ui--copy--regular" icon-size="16px" symbol-size="16px"
                        fore-color="currentColor" back-color="transparent" aria-hidden="true"></coral-icon>
                </button><span class="status" role="status">${this.copyStatus}</span>` : nothing}
            </div>
        </div>`;
    }
}
