import { html, unsafeCSS } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { ThemedElement } from '@lib/theme';
import styles from './CoralAccordion.less?inline';

function faqText(node: Node): string {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? '';
    if (!(node instanceof Element) || node.matches('script, style, template, [hidden], coral-accordion')) return '';
    const text = Array.from(node.childNodes, faqText).join('');
    return node.matches('br, p, div, li, ul, ol, section, h1, h2, h3, h4, h5, h6') ? ' ' + text + ' ' : text;
}

function slotText(slot: HTMLSlotElement) {
    return slot.assignedNodes().map(faqText).join('').replace(/\s+/g, ' ').trim();
}

function createFaqPage(doc: Document) {
    const items = new Set<CoralAccordion>();
    const script = doc.createElement('script');
    script.type = 'application/ld+json';
    let pending = false;

    function schedule() {
        if (pending) return;
        pending = true;
        queueMicrotask(() => {
            pending = false;
            const mainEntity = [];
            for (const item of items) {
                const root = item.shadowRoot!;
                const name = slotText(root.querySelector<HTMLSlotElement>('slot[name="summary"]')!);
                const text = slotText(root.querySelector<HTMLSlotElement>('slot:not([name])')!);
                if (name && text) mainEntity.push({
                    '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text }
                });
            }
            if (!mainEntity.length) {
                script.remove();
                return;
            }
            const json = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity });
            const content = json.replace(/</g, '\\u003c');
            if (script.textContent !== content) script.textContent = content;
            if (!script.isConnected) doc.head.append(script);
        });
    }

    return (item: CoralAccordion) => {
        items.add(item);
        const observer = new MutationObserver(schedule);
        observer.observe(item, {
            childList: true, subtree: true, characterData: true, attributeFilter: ['slot', 'hidden']
        });
        schedule();
        return () => {
            observer.disconnect();
            items.delete(item);
            schedule();
        };
    };
}

const faqPages = new WeakMap<Document, ReturnType<typeof createFaqPage>>();

@customElement('coral-accordion')
export class CoralAccordion extends ThemedElement {
    static styles = unsafeCSS(styles);
    /** Имя группы для совместной работы пунктов в режиме single. */
    @property({ reflect: true }) accessor name: string | undefined;
    /** В режиме single открытие пункта закрывает другие пункты той же группы. */
    @property({ reflect: true, useDefault: true }) accessor mode: 'multi' | 'single' = 'multi';
    /** Добавляет вопрос и ответ в разметку FAQPage. */
    @property({ type: Boolean, reflect: true }) accessor faq = false;
    private unregisterFaq?: () => void;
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
        if (!this.isConnected) return;
        if (this.faq && !this.unregisterFaq) {
            const doc = this.ownerDocument;
            const register = faqPages.get(doc) ?? createFaqPage(doc);
            faqPages.set(doc, register);
            this.unregisterFaq = register(this);
        } else if (!this.faq) {
            this.unregisterFaq?.();
            this.unregisterFaq = undefined;
        }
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
        this.unregisterFaq?.();
        this.unregisterFaq = undefined;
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
