import { html, nothing, unsafeCSS } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { repeat } from 'lit/directives/repeat.js';
import EmblaCarousel, { type EmblaCarouselType, type EmblaOptionsType } from 'embla-carousel';
import type { PagerScale } from '../../../common/types';
import styles from './CoralSlider/CoralSlider.less?inline';
import { ResponsiveElement } from '../responsive';
import { connectButtons } from './slider-buttons';

const slideSlots = new WeakMap<Element, { owner: CoralSlider; original: string | null }>();

@customElement('coral-slider')
export class CoralSlider extends ResponsiveElement {
    static styles = unsafeCSS(styles);
    @property({ reflect: true, useDefault: true }) accessor slides = '1 / 2 / 3 / 4 / 4';
    @property({ reflect: true, useDefault: true }) accessor gap = '24px';
    @property({ type: Boolean, reflect: true, useDefault: true }) accessor loop = false;
    @property({ reflect: true, useDefault: true }) accessor align: 'start' | 'center' | 'end' = 'start';
    @property({ reflect: true, useDefault: true }) accessor nav: 'on' | 'off' = 'on';
    @property({ attribute: 'pager-scale', reflect: true, useDefault: true }) accessor pagerScale: PagerScale = 'discrete';
    @property({ attribute: 'prev-button', reflect: true }) accessor prevButton: string | undefined;
    @property({ attribute: 'next-button', reflect: true }) accessor nextButton: string | undefined;
    @query('.viewport') private accessor viewport!: HTMLElement;
    @query('.track') private accessor track!: HTMLElement;

    private readonly reduced = matchMedia('(prefers-reduced-motion: reduce)');
    private keyboard = false;
    private readonly onKey = () => { this.keyboard = true; };
    private readonly onPointer = () => { this.keyboard = false; };
    private readonly refreshSlider = () => {
        this.needsInit = true;
        this.requestUpdate();
    };
    private readonly names = new WeakMap<Element, string>();
    private sequence = 0;
    private elements: Element[] = [];
    private embla?: EmblaCarouselType;
    private external?: ReturnType<typeof connectButtons>;
    private needsInit = true;
    private initializing = false;
    private previousLayout = -1;
    private selected?: Element;
    private index = 0;
    private count = 0;
    private fraction = 0;
    private progress = 0;
    private canPrev = false;
    private canNext = false;

    connectedCallback() {
        super.connectedCallback();
        document.addEventListener('keydown', this.onKey, true);
        document.addEventListener('pointerdown', this.onPointer, true);
        this.reduced.addEventListener('change', this.refreshSlider);
        this.refreshSlider();
    }

    disconnectedCallback() {
        document.removeEventListener('keydown', this.onKey, true);
        document.removeEventListener('pointerdown', this.onPointer, true);
        this.reduced.removeEventListener('change', this.refreshSlider);
        this.external?.disconnect();
        this.external = undefined;
        this.embla?.destroy();
        this.embla = undefined;
        for (const element of this.elements) this.restoreSlot(element);
        this.elements = [];
        super.disconnectedCallback();
    }

    private restoreSlot(element: Element) {
        const slot = slideSlots.get(element);
        if (slot?.owner !== this) return;
        if (slot.original === null) element.removeAttribute('slot');
        else element.slot = slot.original;
        slideSlots.delete(element);
    }

    protected willUpdate() {
        if (!this.isConnected) return;
        const elements = Array.from(this.children).filter(el => el.localName === 'coral-slide');
        if (elements.length !== this.elements.length || elements.some((el, i) => el !== this.elements[i])) {
            this.needsInit = true;
            const active = new Set(elements);
            for (const element of this.elements) if (!active.has(element)) this.restoreSlot(element);
            this.elements = elements;
            for (const element of elements) {
                const slot = slideSlots.get(element);
                if (slot) slot.owner = this;
                else slideSlots.set(element, { owner: this, original: element.getAttribute('slot') });
                if (!this.names.has(element)) this.names.set(element, `coral-slider-slide-${this.sequence++}`);
                element.slot = this.names.get(element)!;
            }
        }
    }

    protected updated(changed: Map<PropertyKey, unknown> = new Map()) {
        super.updated();
        if (!this.isConnected) return;
        if (!this.external || changed.has('prevButton') || changed.has('nextButton')) {
            this.external?.disconnect();
            this.external = connectButtons(this, direction => direction === 'prev' ? this.canPrev : this.canNext);
        }
        if (this.needsInit || this.previousLayout !== this.layoutIndex ||
            ['gap', 'slides', 'align', 'loop'].some(key => changed.has(key))) {
            this.needsInit = false;
            this.previousLayout = this.layoutIndex;
            this.initialize();
        }
    }

    private initialize() {
        const specs = (this.slides || '1').split(/[/,]/);
        const value = Number(specs[this.layoutIndex] ?? specs.at(-1));
        const columns = Number.isFinite(value) ? Math.max(1, value) : 1;
        this.style.setProperty('--coral-slider-props-gap', this.gap);
        this.style.setProperty('--coral-slider-slide-basis', columns <= 1 ? '100%'
            : `calc((100% - (${this.gap} * ${Math.ceil(columns) - 1})) / ${columns})`);
        if (!this.elements.length) {
            this.embla?.destroy();
            this.embla = undefined;
            this.updateMetrics();
            return;
        }
        const options: EmblaOptionsType = {
            container: this.track, align: this.align, loop: this.loop,
            containScroll: this.loop ? undefined : 'trimSnaps',
            duration: this.reduced.matches ? 0 : 16, watchSlides: false, slidesToScroll: 1
        };
        this.initializing = true;
        try {
            if (this.embla) this.embla.reInit(options);
            else {
                this.embla = EmblaCarousel(this.viewport, options);
                this.embla.on('reInit', this.updateMetrics);
                this.embla.on('select', this.sync).on('scroll', this.sync).on('settle', this.sync);
            }
            const position = this.selected ? this.elements.indexOf(this.selected) : -1;
            const snap = this.embla.internalEngine().slideRegistry.findIndex(group => group.includes(position));
            const index = snap < 0 ? this.index : snap;
            this.embla.scrollTo(Math.max(0, Math.min(index, this.embla.scrollSnapList().length - 1)), true);
        } finally {
            this.initializing = false;
        }
        this.updateMetrics();
    }

    private readonly updateMetrics = () => {
        this.fraction = this.embla ? Math.min(1, this.viewport.clientWidth / Math.max(this.track.scrollWidth, 1)) : 0;
        this.sync();
    };

    private readonly sync = () => {
        if (this.initializing) return;
        const previous = this.index;
        this.index = this.embla?.selectedScrollSnap() ?? 0;
        this.count = this.embla?.scrollSnapList().length ?? 0;
        this.progress = this.embla?.scrollProgress() ?? 0;
        const position = this.embla?.internalEngine().slideRegistry[this.index]?.[0];
        this.selected = position === undefined ? undefined : this.elements[position];
        const prev = this.embla?.canScrollPrev() ?? false;
        const next = this.embla?.canScrollNext() ?? false;
        if (prev !== this.canPrev || next !== this.canNext) {
            this.canPrev = prev;
            this.canNext = next;
            this.external?.update();
        }
        this.requestUpdate();
        if (previous !== this.index) this.dispatchEvent(new CustomEvent('change', { detail: [{ index: this.index }] }));
    };

    prev() {
        if (this.embla?.canScrollPrev()) this.embla.scrollPrev(this.keyboard || this.reduced.matches);
    }

    next() {
        if (this.embla?.canScrollNext()) this.embla.scrollNext(this.keyboard || this.reduced.matches);
    }

    select(index: number) {
        if (Number.isInteger(index) && index >= 0 && index < this.count) {
            this.embla?.scrollTo(index, this.keyboard || this.reduced.matches);
        }
    }

    protected render() {
        const arrows = this.nav === 'on' && this.count > 1;
        const theme = this.dark ? 'dark' : 'light';
        return html`<div class="container" part="container">
            <div class="coral-slider" part="base">
                ${arrows ? html`<coral-nav-button class="nav" part="nav nav-prev"
                    exportparts="button:nav-button, button:nav-prev-button" preset="left" label="Предыдущий слайд"
                    theme=${theme} ?disabled=${!this.canPrev} @click=${this.prev}></coral-nav-button>` : nothing}
                <div class="viewport" part="viewport">
                    <div class="track" part="track">
                        ${repeat(this.elements, el => el, el => html`<div class="slide" part="slide">
                            <slot name=${this.names.get(el)}></slot>
                        </div>`)}
                    </div>
                </div>
                ${arrows ? html`<coral-nav-button class="nav" part="nav nav-next"
                    exportparts="button:nav-button, button:nav-next-button" preset="right" label="Следующий слайд"
                    theme=${theme} ?disabled=${!this.canNext} @click=${this.next}></coral-nav-button>` : nothing}
            </div>
            ${this.pagerScale !== 'off' && this.count > 1 ? html`<coral-pager part="pager"
                exportparts="base:pager-base, scale:pager-scale, discrete-scale:pager-discrete-scale, continuous-scale:pager-continuous-scale, track:pager-track, dot:pager-dot, active-dot:pager-active-dot, thumb:pager-thumb"
                theme=${theme} scale=${this.pagerScale} shifters="off"
                .itemsState=${Array.from({ length: this.count }, (_, i) => Number(i === this.index))}
                .scrollState=${{ visibleFraction: this.fraction, shiftFraction: this.progress * (1 - this.fraction) }}
                @select=${(event: CustomEvent) => this.select(event.detail?.[0])}></coral-pager>` : nothing}
        </div>`;
    }
}
