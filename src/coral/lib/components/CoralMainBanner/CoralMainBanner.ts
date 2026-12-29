import { html, unsafeCSS, nothing } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { styleMap } from 'lit/directives/style-map.js';
import styles from './CoralMainBanner.less?inline';
import { ResponsiveElement } from '@lib/responsive';
import { IconFilter } from '@lib/filter';

function parseWidth(value: string | null) {
    return value?.includes('/') ? value : Number(value);
}

@customElement('coral-main-banner')
export class CoralMainBanner extends ResponsiveElement {
    static styles = unsafeCSS(styles);
    /** Вариант nlp показывает одно фото рядом с текстом или под ним на узком экране. */
    @property({ reflect: true, useDefault: true }) accessor variant: 'default' | 'nlp' = 'default';
    /** Максимальная ширина надзаголовка стандартного баннера в ch. Одно число или ряд через «/» от phone до wide. Ноль снимает ограничение. */
    @property({ attribute: 'preface-width', converter: parseWidth, reflect: true, useDefault: true }) accessor prefaceWidth: number | string = 0;
    /** Максимальная ширина заголовка в ch. Одно число или ряд через «/» от phone до wide. Ноль снимает ограничение. */
    @property({ attribute: 'line-width', converter: parseWidth, reflect: true, useDefault: true }) accessor lineWidth: number | string = 0;
    /** Насыщенность H1 для всех ширин. Допустимы 300, 400, 500, 600, 700 и 800. По умолчанию 600. */
    @property({ attribute: 'line-weight', type: Number, reflect: true, useDefault: true }) accessor lineWeight: number = 600;
    /** Максимальная ширина пояснения в ch. Одно число или ряд через «/» от phone до wide. Ноль снимает ограничение. */
    @property({ attribute: 'subline-width', converter: parseWidth, reflect: true, useDefault: true }) accessor sublineWidth: number | string = 0;
    @query('.landmark') private accessor landmark!: HTMLElement | null;
    private readonly filter = new IconFilter();
    private fitFrame = 0;
    private fitWidth = -1;
    private fitInfo: HTMLElement | null = null;
    private readonly fitResize = new ResizeObserver(entries => {
        const width = entries[0]?.contentRect.width;
        if (width === undefined || width === this.fitWidth) return;
        this.fitWidth = width;
        this.scheduleFit();
    });
    private readonly fitContent = new MutationObserver(() => this.scheduleFit());
    private readonly scheduleFit = () => {
        if (!this.isConnected || this.fitFrame) return;
        this.fitFrame = requestAnimationFrame(() => {
            this.fitFrame = 0;
            this.fitHeading();
        });
    };

    connectedCallback() {
        super.connectedCallback();
        this.fitContent.observe(this, { subtree: true, childList: true, characterData: true,
            attributes: true, attributeFilter: ['slot', 'class'] });
        this.ownerDocument.fonts.addEventListener('loadingdone', this.scheduleFit);
        void this.ownerDocument.fonts.ready.then(this.scheduleFit);
        if (this.hasUpdated) this.watchFit();
    }

    private watchFit() {
        const info = this.renderRoot.querySelector<HTMLElement>('[part="info"]');
        if (info !== this.fitInfo) {
            this.fitResize.disconnect();
            this.fitInfo = info;
            this.fitWidth = -1;
            if (info) this.fitResize.observe(info);
        }
        this.scheduleFit();
    }

    private fitHeading() {
        const root = this.renderRoot.querySelector<HTMLElement>('.coral-main-banner');
        const slot = this.renderRoot.querySelector<HTMLSlotElement>('slot[name="line"]');
        if (!root || !slot) return;
        this.renderRoot.querySelector('.line-copy')?.remove();
        slot.classList.remove('line-hidden', 'line-fitting');
        root.style.removeProperty('--line-fit-size');
        root.style.removeProperty('--line-fit-leading');
        const heading = slot.assignedElements().find(element => element.tagName === 'H1') as HTMLElement | undefined;
        if (!heading || !heading.getBoundingClientRect().width) return;

        // Measure the real slotted text, including inline markup and manual line breaks.
        const nodes: { node: Text; start: number; end: number }[] = [];
        let text = '';
        const walker = this.ownerDocument.createTreeWalker(heading, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            if (node.nodeType === Node.TEXT_NODE) {
                nodes.push({ node: node as Text, start: text.length, end: text.length + (node.textContent?.length ?? 0) });
                text += node.textContent;
            } else if ((node as Element).tagName === 'BR') text += '\n';
        }
        const tokens = [...text.matchAll(/[^ \t\n\r\f\u200b]+/gu)];
        const broken = () => tokens.filter(token => {
            const start = token.index;
            const end = start + token[0].length;
            const first = nodes.find(item => item.start <= start && item.end > start);
            const last = nodes.find(item => item.start < end && item.end >= end);
            if (!first || !last) return false;
            const range = this.ownerDocument.createRange();
            range.setStart(first.node, start - first.start);
            range.setEnd(last.node, end - last.start);
            const rects = [...range.getClientRects()].filter(rect => rect.width && rect.height);
            const bounds = heading.getBoundingClientRect();
            return rects.some(rect => rect.left < bounds.left - 1 || rect.right > bounds.right + 1 ||
                Math.abs((rect.top + rect.bottom) - (rects[0].top + rects[0].bottom)) >
                    Math.min(rect.height, rects[0].height));
        });
        const initial = parseFloat(getComputedStyle(heading).fontSize);
        if (!broken().length) return;
        if (initial > 28) slot.classList.add('line-fitting');
        for (const size of [56, 40, 32, 28].filter(size => size < initial)) {
            root.style.setProperty('--line-fit-size', size + 'px');
            root.style.setProperty('--line-fit-leading', size + 8 + 'px');
            if (!broken().length) return;
        }

        // Keep interactive content visible and focusable in the original heading.
        if (heading.querySelector('a, button, input, select, textarea, [tabindex], [contenteditable]')) return;
        // Only the visual copy may relax a preposition's NBSP at the minimum size.
        root.style.setProperty('--line-fit-size', '28px');
        root.style.setProperty('--line-fit-leading', '36px');
        const breaks = new Set<number>();
        for (const token of broken()) {
            for (const match of token[0].matchAll(/(?<![\p{L}\p{N}])(?:[а-яё]{1,2}|без|для|над|под|при|про|через)\u00a0/giu)) {
                breaks.add(token.index + match.index + match[0].length - 1);
            }
        }
        if (!breaks.size) return;
        const copy = this.ownerDocument.createElement('div');
        copy.className = 'line-copy';
        copy.setAttribute('aria-hidden', 'true');
        copy.inert = true;
        const headingStyle = getComputedStyle(heading);
        for (const key of ['font-family', 'font-style', 'letter-spacing', 'text-transform', 'text-align', 'text-decoration', 'color']) {
            copy.style.setProperty(key, headingStyle.getPropertyValue(key));
        }
        let offset = 0;
        const append = (source: Node, target: Node) => {
            for (const child of source.childNodes) {
                if (child.nodeType === Node.TEXT_NODE) {
                    const value = child.textContent ?? '';
                    target.appendChild(this.ownerDocument.createTextNode(value.split('').map((char, index) =>
                        breaks.has(offset + index) ? ' ' : char).join('')));
                    offset += value.length;
                } else if (child instanceof HTMLElement) {
                    if (child.tagName === 'BR') {
                        target.appendChild(this.ownerDocument.createElement('br'));
                        offset++;
                    } else {
                        // Recreate inert text spans: no duplicate ids, links or custom elements.
                        const span = this.ownerDocument.createElement('span');
                        const style = getComputedStyle(child);
                        for (const key of ['font-weight', 'font-style', 'text-decoration', 'color']) {
                            span.style.setProperty(key, style.getPropertyValue(key));
                        }
                        target.appendChild(span);
                        append(child, span);
                    }
                }
            }
        };
        append(heading, copy);
        slot.after(copy);
        slot.classList.add('line-hidden');
    }

    protected get dark(): boolean {
        return this.variant !== 'nlp' && super.dark;
    }

    protected updated() {
        super.updated();
        const url = this.filter.sync(this.landmark ?? undefined, { 'icon-prefix': 'ui--map--solid' });
        this.style.setProperty('--coral-main-banner-icon-filter-unique-url', url);
        this.watchFit();
    }

    disconnectedCallback() {
        this.fitResize.disconnect();
        this.fitContent.disconnect();
        this.fitWidth = -1;
        this.fitInfo = null;
        cancelAnimationFrame(this.fitFrame);
        this.fitFrame = 0;
        this.ownerDocument.fonts.removeEventListener('loadingdone', this.scheduleFit);
        this.filter.clear();
        super.disconnectedCallback();
    }

    protected render() {
        const limit = (value: number | string) => {
            const widths = String(value).split('/');
            const width = Number(widths[this.layoutIndex] ?? widths.at(-1));
            return Number.isFinite(width) && width > 0 ? `min(100%, ${width}ch)` : 'none';
        };
        return html`<div class="coral-main-banner" part="root base" role="region" aria-label="Главный баннер"
            style=${styleMap({
                '--preface-width': limit(this.prefaceWidth),
                '--line-width': limit(this.lineWidth),
                '--line-weight': [300, 400, 500, 600, 700, 800].includes(this.lineWeight) ? this.lineWeight : 600,
                '--subline-width': limit(this.sublineWidth),
            })}>
            ${this.variant === 'nlp' ? this.renderNlp() : this.renderStandard()}
        </div>`;
    }

    private renderNlp() {
        return html`<div class="nlp" part="stack">
            <div class="info" part="info">
                <div class="wording" part="wording">
                    <slot name="line"></slot>
                    ${this.slots.has('subline') ? html`<slot name="subline"></slot>` : nothing}
                </div>
                ${this.slots.has('actions') ? html`<slot name="actions" part="actions"></slot>` : nothing}
            </div>
            <div class="visual" part="visual"><slot name="visual"></slot></div>
        </div>`;
    }

    private renderStandard() {
        const suffix = this.dark ? '-dark' : '-light';
        const visual = this.visualSlot(suffix) ?? `visual-undefined${suffix}`;
        const image = this.slots.get(visual)?.[0];
        const tone = image?.getAttribute('tone') || image?.getAttribute('mood');
        return html`<div class="stack" part="stack">
            <div class="layer visual" part="visual"><slot name=${visual}></slot></div>
            ${this.slots.has('geotag') ? html`<div class="layer geotag" part="geotag">
                <div class="landmark" part="landmark" icon-prefix="ui--map--solid" aria-label="Геометка">
                    <slot name="geotag"></slot>
                </div>
            </div>` : nothing}
            <div class="layer info" part="info">
                <div class=${tone === 'dark' ? 'wording light' : 'wording dark'} part="wording">
                    ${['preface', 'line', 'subline'].map(name => this.slots.has(name) ? html`<slot name=${name}></slot>` : nothing)}
                </div>
                ${this.slots.has('actions') ? html`<slot name="actions" part="actions"></slot>` : nothing}
            </div>
        </div>`;
    }
}
