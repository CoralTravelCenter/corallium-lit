import { html, unsafeCSS, nothing } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import styles from './CoralCollection.less?inline';
import { ResponsiveElement } from '@lib/responsive';
import * as tokens from '@styles/figma-vars.js';
import { createDefaults } from '@lib/defaults';
import type { CollectionItemsLayout, CollectionOverflow, PagerScale } from '@/common/types';

@customElement('coral-collection')
export class CoralCollection extends ResponsiveElement {
    static styles = unsafeCSS(styles);
    /** Число колонок и режим ширины на каждом пороге, например 1 strict / 2 auto. */
    @property({ reflect: true }) accessor layout: string | undefined;
    /** Перенос карточек на новую строку или горизонтальная прокрутка. */
    @property({ reflect: true, useDefault: true }) accessor overflow: CollectionOverflow = 'wrap';
    /** Оформление карточек коллекции. */
    @property({ attribute: 'items-trait', reflect: true }) accessor itemsTrait: string | undefined;
    /** Расположение изображения и текста. Значение alternate чередует стороны. */
    @property({ attribute: 'items-layout', reflect: true }) accessor itemsLayout: CollectionItemsLayout | undefined;
    /** Вид шкалы страниц. Значение off скрывает шкалу. */
    @property({ attribute: 'pager-scale', reflect: true, useDefault: true }) accessor pagerScale: PagerScale = 'discrete';
    @query('.items-container') private accessor list!: HTMLElement;
    private readonly defaults = createDefaults(['layout']);
    private readonly reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    private keyboard = false;
    private frame = 0;
    private width = 0;
    private total = 0;
    private appliedGrid?: string;

    private readonly onKey = () => { this.keyboard = true; };
    private readonly onPointer = () => { this.keyboard = false; };

    connectedCallback() {
        super.connectedCallback();
        document.addEventListener('keydown', this.onKey, true);
        document.addEventListener('pointerdown', this.onPointer, true);
    }

    disconnectedCallback() {
        document.removeEventListener('keydown', this.onKey, true);
        document.removeEventListener('pointerdown', this.onPointer, true);
        this.stopMeasuring();
        this.defaults.disconnect();
        super.disconnectedCallback();
    }

    private get items() {
        return this.slots.get('') ?? [];
    }

    private gridStyle() {
        const layout = this.layout || '1 strict / 2 auto / 3 auto / 4 auto / 4 auto';
        const specs = layout.split(/\s*[/,]\s*/);
        const fields = (specs[this.layoutIndex] ?? specs.at(-1)!).trim().split(/\s+/);
        const first = fields[0] === 'auto' || fields[0] === 'strict';
        const count = Number(fields[first ? 1 : 0]);
        const columns = Number.isFinite(count) && count > 0 ? count : 1;
        if (this.overflow === 'wrap') {
            const size = fields[first ? 0 : 1] === 'strict' ? `${1 / columns}fr` : 'auto';
            return `display:grid;grid-template-columns:repeat(auto-fit, minmax(calc(100% / ${columns + 1} + 1px), ${size}))`;
        }
        return `display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - ${tokens.padding_l_g} * ${columns - 1}) / ${columns})`;
    }

    private readonly scheduleMeasure = () => {
        if (this.frame || !this.isConnected || this.overflow !== 'scroll') return;
        this.frame = requestAnimationFrame(() => {
            this.frame = 0;
            this.measure();
        });
    };
    private readonly itemResize = new ResizeObserver(this.scheduleMeasure);
    // Text and images can overflow a fixed-width card without resizing its box.
    private readonly contentChanges = new MutationObserver(this.scheduleMeasure);

    private readonly watchItems = () => {
        if (!this.isConnected || this.overflow !== 'scroll') return;
        this.itemResize.disconnect();
        this.contentChanges.disconnect();
        this.itemResize.observe(this.list);
        for (const item of this.list.querySelector('slot')!.assignedElements()) {
            this.itemResize.observe(item);
            this.contentChanges.observe(item, {
                subtree: true, childList: true, characterData: true,
                attributeFilter: ['class', 'style', 'hidden']
            });
        }
    };

    private stopMeasuring() {
        this.itemResize.disconnect();
        this.contentChanges.disconnect();
        this.removeEventListener('load', this.scheduleMeasure, true);
        cancelAnimationFrame(this.frame);
        this.frame = 0;
        this.appliedGrid = undefined;
        this.width = this.total = 0;
    }

    private measure() {
        const { clientWidth, scrollWidth } = this.list;
        if (this.width === clientWidth && this.total === scrollWidth) return;
        if (scrollWidth > clientWidth && this.total <= this.width) this.list.scrollLeft = 0;
        this.width = clientWidth;
        this.total = scrollWidth;
        this.requestUpdate();
    }

    protected updated() {
        super.updated();
        if (!this.isConnected) return;
        this.style.setProperty('--coral-collection-text-color', this.dark ? tokens.color_text_dark__dark : tokens.color_text_dark__light);
        this.defaults.sync(this.items.map((element, index) => ({
            element, attributes: {
                trait: this.itemsTrait || null,
                layout: this.itemsLayout === 'alternate' ? (index % 2 ? 'alt' : 'normal') : this.itemsLayout || null
            }
        })));
        if (this.overflow !== 'scroll') {
            if (this.appliedGrid) this.stopMeasuring();
            return;
        }
        const grid = this.gridStyle();
        if (!this.appliedGrid) {
            this.watchItems();
            this.addEventListener('load', this.scheduleMeasure, true);
        } else if (grid !== this.appliedGrid) {
            this.scheduleMeasure();
        }
        this.appliedGrid = grid;
    }

    private navigate(event: CustomEvent) {
        const value = event.detail?.[0];
        const bounds = this.list.getBoundingClientRect();
        const style = getComputedStyle(this.list);
        const rtl = style.direction === 'rtl';
        const edge = rtl ? bounds.right - (parseFloat(style.paddingRight) || 0)
            : bounds.left + (parseFloat(style.paddingLeft) || 0);
        const offset = (element: Element) => {
            const rect = element.getBoundingClientRect();
            return rtl ? rect.right - edge : rect.left - edge;
        };
        let item: Element | undefined;
        if (event.type === 'select' && Number.isInteger(value)) item = this.items[value];
        if (event.type === 'step') {
            const start = (element: Element) => offset(element) * (rtl ? -1 : 1);
            if (value === 'next') item = this.items.find(el => start(el) > 1);
            if (value === 'prev') item = [...this.items].reverse().find(el => start(el) < -1);
        }
        if (item) this.list.scrollBy({
            left: offset(item), behavior: this.keyboard || this.reducedMotion.matches ? 'instant' : 'smooth'
        });
    }

    private renderPager() {
        if (this.overflow !== 'scroll' || this.total <= this.width) return nothing;
        const bounds = this.list.getBoundingClientRect();
        const fractions = this.items.map(item => {
            const rect = item.getBoundingClientRect();
            const area = rect.width * rect.height;
            const width = Math.max(0, Math.min(rect.right, bounds.right) - Math.max(rect.left, bounds.left));
            const height = Math.max(0, Math.min(rect.bottom, bounds.bottom) - Math.max(rect.top, bounds.top));
            return area > 0 ? width * height / area : 0;
        });
        const offset = Math.abs(this.list.scrollLeft);
        return html`<coral-pager part="pager" scale=${this.pagerScale}
            exportparts="base:pager-base, scale:pager-scale, discrete-scale:pager-discrete-scale, continuous-scale:pager-continuous-scale, track:pager-track, dot:pager-dot, active-dot:pager-active-dot, thumb:pager-thumb, shift-button:pager-shift-button, shift-prev-button:pager-shift-prev-button, shift-next-button:pager-shift-next-button"
            .shiftDisabled=${{ prev: offset <= 1, next: this.total - this.width - offset <= 1 }}
            .itemsState=${fractions}
            .scrollState=${{ visibleFraction: Math.min(1, this.width / this.total), shiftFraction: this.list.scrollLeft / this.total }}
            @step=${this.navigate} @select=${this.navigate}></coral-pager>`;
    }

    protected render() {
        return html`<div class="container" part="container">
            <div class="coral-collection" part="root base" role="region" aria-label="Коллекция">
                ${this.slots.has('heading') ? html`<slot name="heading" part="heading"></slot>` : nothing}
                <div class="items-container" part="items" aria-label="Элементы коллекции"
                    style=${this.gridStyle()} @scroll=${() => this.requestUpdate()}><slot @slotchange=${this.watchItems}></slot></div>
                ${this.renderPager()}
            </div>
        </div>`;
    }
}
