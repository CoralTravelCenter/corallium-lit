import { LitElement } from 'lit';
import { property } from 'lit/decorators.js';
import type { Theme } from '../../common/types';

export abstract class ThemedElement extends LitElement {
    /** Цветовая тема. Значение inherit берёт тему у родителя или страницы. */
    @property({ reflect: true, useDefault: true }) accessor theme: Theme = 'inherit';

    private parentTheme?: ThemedElement;
    private readonly childrenUsingTheme = new Set<ThemedElement>();
    private readonly system = matchMedia('(prefers-color-scheme: dark)');
    private readonly refresh = () => this.requestUpdate();
    private readonly observer = new MutationObserver(this.refresh);
    private previousDark?: boolean;

    protected get inheritParentTheme(): boolean { return true; }

    protected get dark(): boolean {
        if (this.theme === 'system') return this.system.matches;
        if (this.theme !== 'inherit') return this.theme === 'dark';
        if (this.parentTheme) return this.parentTheme.dark;
        const root = this.ownerDocument.documentElement;
        const declared = root.dataset.pageTheme;
        return declared === 'dark' || (declared !== 'light' && root.classList.contains('dark'));
    }

    connectedCallback() {
        super.connectedCallback();
        let node: Node | null = this.inheritParentTheme ? this.parentNode : null;
        while (node && !(node instanceof ThemedElement)) {
            node = node instanceof ShadowRoot ? node.host : node.parentNode;
        }
        this.parentTheme = node ?? undefined;
        this.parentTheme?.childrenUsingTheme.add(this);
        if (!this.parentTheme) this.observer.observe(this.ownerDocument.documentElement, {
            attributeFilter: ['class', 'data-page-theme']
        });
        this.system.addEventListener('change', this.refresh);
        this.requestUpdate();
    }

    protected updated() {
        if (this.previousDark === this.dark) return;
        this.previousDark = this.dark;
        for (const child of this.childrenUsingTheme) child.requestUpdate();
    }

    disconnectedCallback() {
        this.parentTheme?.childrenUsingTheme.delete(this);
        this.parentTheme = undefined;
        this.observer.disconnect();
        this.system.removeEventListener('change', this.refresh);
        super.disconnectedCallback();
    }
}
