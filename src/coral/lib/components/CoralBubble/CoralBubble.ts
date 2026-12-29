import { html, nothing, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import styles from './CoralBubble.less?inline';
import { ThemedElement } from '@lib/theme';

@customElement('coral-bubble')
export class CoralBubble extends ThemedElement {
    static styles = unsafeCSS(styles);
    /** Адрес перехода. Без адреса элемент работает как кнопка. */
    @property({ attribute: 'redirect-to', reflect: true }) accessor redirectTo: string | undefined;
    /** CSS-селектор контейнера, в который переносится элемент. */
    @property({ attribute: 'teleport-to', reflect: true }) accessor teleportTo: string | undefined;
    /** Доступное название для программ чтения с экрана. */
    @property({ reflect: true }) accessor label: string | undefined;
    private origin?: Comment;
    private destination?: Element;
    private readonly moves = new MutationObserver(() => this.place());

    connectedCallback() {
        super.connectedCallback();
        if (this.origin && !this.destination && !this.teleportTo && this.origin.nextSibling !== this) {
            this.before(this.origin);
        }
        if (!this.origin) {
            this.origin = this.ownerDocument.createComment('coral-bubble origin');
            this.before(this.origin);
        }
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        // Removing the destination also disconnects us. Wait for synchronous DOM moves.
        queueMicrotask(() => {
            if (this.isConnected) return;
            if (this.destination?.contains(this) && this.origin?.isConnected) this.place();
            if (this.isConnected) return;
            this.moves.disconnect();
            this.origin?.remove();
            this.origin = undefined;
            this.destination = undefined;
        });
    }

    // Reconnect before render so the current update uses the destination's theme.
    protected willUpdate() {
        this.moves.disconnect();
        if (!this.isConnected) return;
        if (this.teleportTo) this.moves.observe(this.ownerDocument.documentElement, {
            subtree: true, childList: true, attributes: true
        });
        if (this.teleportTo || this.destination) this.place();
    }

    private place() {
        if (!this.origin?.isConnected) {
            if (this.destination?.contains(this)) this.remove();
            return;
        }
        if (!this.isConnected && !this.destination?.contains(this)) return;
        let target: Element | null = null;
        if (this.teleportTo?.trim()) {
            try { target = this.ownerDocument.querySelector(this.teleportTo); }
            catch { /* Invalid selectors restore the original position. */ }
        }
        if (target && !this.contains(target)) {
            this.destination = target;
            if (this.parentNode !== target) target.append(this);
        } else {
            this.destination = undefined;
            if (this.origin.nextSibling !== this) this.origin.after(this);
        }
    }

    protected render() {
        const content = html`<slot name="icon" part="icon"></slot><slot name="text" part="text"></slot>`;
        const classes = this.dark ? 'bubble dark' : 'bubble';
        return this.redirectTo
            ? html`<a class=${classes} part="base trigger" href=${this.redirectTo} target="_blank"
                rel="noopener noreferrer" aria-label=${this.label ?? nothing}>${content}</a>`
            : html`<button class=${classes} type="button" part="base trigger"
                aria-label=${this.label ?? nothing}>${content}</button>`;
    }
}
