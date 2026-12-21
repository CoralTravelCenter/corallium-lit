import { containerBreakpoints, validLayoutKeys } from '../../common/types';
import { ThemedElement } from './theme';

export abstract class ResponsiveElement extends ThemedElement {
    protected layoutIndex = 0;
    protected slots = new Map<string, Element[]>();
    private readonly contentObserver = new MutationObserver(records => {
        if (records.some(({ target, type }) => type === 'childList' ? target === this : target.parentNode === this)) {
            this.requestUpdate();
        }
    });
    private readonly resize = new ResizeObserver(entries => {
        const width = entries[0]?.contentRect.width;
        if (width === undefined || !this.isConnected) return;
        const index = validLayoutKeys.filter(key => width >= containerBreakpoints[key]).length - 1;
        if (index !== this.layoutIndex) {
            this.layoutIndex = index;
            this.requestUpdate();
        }
    });

    connectedCallback() {
        super.connectedCallback();
        this.contentObserver.observe(this, {
            subtree: true, childList: true, attributeFilter: ['slot', 'tone', 'mood']
        });
        if (this.hasUpdated) this.watchContainer();
    }

    private watchContainer() {
        const container = this.renderRoot.querySelector('[part~="container"], [part~="root"]');
        if (container && this.isConnected) this.resize.observe(container);
    }

    protected firstUpdated() {
        this.watchContainer();
    }

    protected willUpdate() {
        this.slots.clear();
        for (const child of this.children) {
            const elements = this.slots.get(child.slot) ?? [];
            elements.push(child);
            this.slots.set(child.slot, elements);
        }
    }

    protected visualSlot(suffix = '', allowSmaller = false) {
        const names = validLayoutKeys.map(key => `visual-${key}${suffix}`);
        const available = (name: string) => this.slots.has(name);
        return names.slice(this.layoutIndex).find(available)
            ?? (allowSmaller ? names.slice(0, this.layoutIndex).reverse().find(available) : undefined);
    }

    disconnectedCallback() {
        this.resize.disconnect();
        this.contentObserver.disconnect();
        super.disconnectedCallback();
    }
}
