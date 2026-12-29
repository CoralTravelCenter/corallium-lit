import { html, nothing, unsafeCSS } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import type { ContinuousPagerState, PagerScale } from '@/common/types';
import * as tokens from '@styles/figma-vars.js';
import styles from './CoralPager.less?inline';
import { ThemedElement } from '@lib/theme';

type Direction = 'prev' | 'next';
const active = (fraction?: number) => Number(fraction) >= 0.5;

@customElement('coral-pager')
export class CoralPager extends ThemedElement {
    static styles = unsafeCSS(styles);
    /** Вид шкалы индикатора страниц. */
    @property({ reflect: true, useDefault: true }) accessor scale: PagerScale = 'discrete';
    /** Показывает или скрывает кнопки перемещения. */
    @property({ reflect: true, useDefault: true }) accessor shifters: 'on' | 'off' = 'on';
    /** Запрещает движение по указанным направлениям prev и next. */
    @property({ attribute: false }) accessor shiftDisabled: Record<Direction, boolean> | undefined;
    /** Доля видимой части каждого элемента от 0 до 1. */
    @property({ attribute: false }) accessor itemsState: number[] = [];
    /** Доли видимой области и смещения для непрерывной шкалы. */
    @property({ attribute: false }) accessor scrollState: ContinuousPagerState = { visibleFraction: 0, shiftFraction: 0 };
    @query('.discrete') private accessor discrete!: HTMLElement | null;

    protected updated() {
        super.updated();
        this.style.setProperty('--coral-pager-dot-color', this.dark ? tokens.color_pagination_bg_default__dark : tokens.color_pagination_bg_default__light);
        this.style.setProperty('--coral-pager-dot-active-color', this.dark ? tokens.color_pagination_bg_active__dark : tokens.color_pagination_bg_active__light);
        this.style.setProperty('--coral-pager-dot-hover-color', this.dark ? tokens.color_pagination_bg_hover__dark : tokens.color_pagination_bg_hover__light);
        this.style.setProperty('--coral-pager-scroll-thumb-width', `${this.scrollState.visibleFraction * 100}%`);
        this.style.setProperty('--coral-pager-scroll-thumb-margin-left', `${this.scrollState.shiftFraction * 100}%`);
        const scale = this.discrete;
        const dot = scale?.children[this.itemsState.findIndex(active)];
        if (!scale || !dot) return;
        const bounds = scale.getBoundingClientRect();
        const item = dot.getBoundingClientRect();
        const padding = parseFloat(getComputedStyle(scale).paddingLeft);
        if (item.left < bounds.left + padding) scale.scrollLeft += item.left - bounds.left - padding;
        else if (item.right > bounds.right - padding) scale.scrollLeft += item.right - bounds.right + padding;
    }

    private isDisabled(direction: Direction) {
        if (this.shiftDisabled) return this.shiftDisabled[direction];
        if (this.scale === 'continuous' && !this.itemsState.length) {
            const { visibleFraction, shiftFraction } = this.scrollState;
            if (visibleFraction <= 0 || visibleFraction >= 1) return true;
            return direction === 'prev' ? shiftFraction <= 0 : shiftFraction >= 1 - visibleFraction;
        }
        return active(this.itemsState.at(direction === 'prev' ? 0 : -1));
    }

    private shift(direction: Direction) {
        if (this.shifters !== 'on') return nothing;
        const prev = direction === 'prev';
        return html`<coral-nav-button preset=${prev ? 'left' : 'right'} ?disabled=${this.isDisabled(direction)}
            part=${`shift shift-${direction}`} exportparts=${`button:shift-button, button:shift-${direction}-button`}
            label=${prev ? 'Предыдущий элемент' : 'Следующий элемент'}
            @click=${() => this.dispatchEvent(new CustomEvent('step', { detail: [direction] }))}></coral-nav-button>`;
    }

    private renderScale() {
        if (this.scale === 'continuous') return html`<div class="scale continuous" part="scale continuous-scale track"><span part="thumb"></span></div>`;
        if (this.scale !== 'discrete') return nothing;
        return html`<div class="scale discrete" part="scale discrete-scale">
            ${this.itemsState.map((value, index) => html`<button type="button"
                part=${active(value) ? 'dot active-dot' : 'dot'} class=${active(value) ? 'active' : ''}
                aria-current=${active(value) ? 'true' : nothing} aria-label=${`Перейти к элементу ${index + 1}`}
                @click=${() => this.dispatchEvent(new CustomEvent('select', { detail: [index] }))}></button>`)}
        </div>`;
    }

    protected render() {
        return html`<div class="container" part="container">
            <div class="coral-pager" part="pager base" role="navigation" aria-label="Пагинация">
                ${this.shift('prev')}${this.renderScale()}${this.shift('next')}
            </div>
        </div>`;
    }
}
