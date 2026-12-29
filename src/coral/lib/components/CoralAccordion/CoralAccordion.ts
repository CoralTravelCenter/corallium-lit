import { html, unsafeCSS } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { ThemedElement } from '@lib/theme';
import styles from './CoralAccordion.less?inline';

@customElement('coral-accordion')
export class CoralAccordion extends ThemedElement {
    static styles = unsafeCSS(styles);
    /** Имя группы для совместной работы пунктов в режиме single. */
    @property({ reflect: true }) accessor name: string | undefined;
    /** В режиме single открытие пункта закрывает другие пункты той же группы. */
    @property({ reflect: true, useDefault: true }) accessor mode: 'multi' | 'single' = 'multi';
    /** Открывает содержимое пункта. */
    @property({ type: Boolean })
    get open() { return this.hasAttribute('open'); }
    set open(value: boolean) { this.toggleAttribute('open', Boolean(value)); }

    @query('details') private accessor details!: HTMLDetailsElement;
    private emitted = false;
    private readonly changes = new MutationObserver(records => {
        if (records.at(-1)?.target === this.details) this.open = this.details.open;
        this.synchronize();
    });

    connectedCallback() {
        super.connectedCallback();
        this.emitted = this.open;
        if (this.hasUpdated) this.observeOpen();
    }

    private observeOpen() {
        for (const element of [this, this.details]) this.changes.observe(element, { attributeFilter: ['open'] });
    }

    protected firstUpdated() {
        if (this.isConnected) this.observeOpen();
    }

    protected updated() {
        super.updated();
        this.synchronize();
    }

    private synchronize() {
        if (!this.isConnected) return;
        if (this.details.open !== this.open) this.details.open = this.open;
        if (!this.open || this.mode !== 'single' || !this.name) return;
        const root = this.getRootNode() as Document | ShadowRoot;
        for (const peer of root.querySelectorAll('coral-accordion[mode="single"][open]')) {
            if (peer !== this && peer.getAttribute('name') === this.name) peer.removeAttribute('open');
        }
    }

    private onToggle() {
        if (!this.isConnected || this.emitted === this.details.open) return;
        this.emitted = this.details.open;
        this.dispatchEvent(new CustomEvent('toggle', { detail: [{ open: this.emitted }] }));
    }

    disconnectedCallback() {
        this.changes.disconnect();
        super.disconnectedCallback();
    }

    protected render() {
        return html`<details class=${this.dark ? 'accordion dark' : 'accordion'} part="base" @toggle=${this.onToggle}>
            <summary part="summary">
                <span class="label"><slot name="summary"></slot></span>
                <span class="icon" part="icon" aria-hidden="true">
                    <slot name="icon">
                        <svg class="chevron" width="11" height="6" viewBox="0 0 11 6" fill="none">
                            <path d="M10.3535 5.5L5.35352 0.5L0.353516 5.5" stroke-linejoin="round" stroke="#535353"/>
                        </svg>
                    </slot>
                </span>
            </summary>
            <div class="content" part="content"><slot></slot></div>
        </details>`;
    }
}
