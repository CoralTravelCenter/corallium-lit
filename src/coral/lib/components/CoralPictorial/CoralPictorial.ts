import { html, unsafeCSS, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import styles from './CoralPictorial.less?inline';
import { ResponsiveElement } from '@lib/responsive';
import * as tokens from '@styles/figma-vars.js';
import { createDefaults } from '@lib/defaults';
import { validLayoutKeys, type PictorialLayout, type PictorialTrait } from '@/common/types';

@customElement('coral-pictorial')
export class CoralPictorial extends ResponsiveElement {
    static styles = unsafeCSS(styles);
    /** Вариант оформления карточки. */
    @property({ reflect: true }) accessor trait: PictorialTrait | undefined;
    /** Вариант alt меняет местами изображение и текст. */
    @property({ reflect: true }) accessor layout: PictorialLayout | undefined;
    /** Доля ширины карточки под текст в виде числа или дроби. */
    @property({ attribute: 'info-fraction', reflect: true }) accessor infoFraction: string | undefined;
    /** Определяет высоту карточки по содержимому в широком контейнере. */
    @property({ attribute: 'auto-height', type: Boolean, reflect: true, useDefault: true }) accessor autoHeight = false;
    private readonly defaults = createDefaults();

    protected updated() {
        super.updated();
        if (!this.isConnected) return;
        const value = compute(this.infoFraction);
        const fraction = value && value > 0 && value < 1 ? value : this.trait === 'vivid' ? 0.382 : 0.5;
        this.style.setProperty('--coral-pictorial-info-section-percent', `${fraction * 100}%`);
        this.style.setProperty('--coral-pictorial-pictorial-min-height', `${(1 - fraction) * 100 / (16 / 9)}cqi`);
        this.style.setProperty('--coral-pictorial-text-color', this.dark ? tokens.color_text_dark__dark : tokens.color_text_dark__light);
        this.style.setProperty('--coral-pictorial-back-color', this.dark ? tokens.footer_color_header_bg_elevation_level_2__dark : tokens.footer_color_header_bg_elevation_level_2__light);
        const place = this.layoutIndex >= 2 && this.layout === 'alt' ? 'start end' : 'start start';
        this.defaults.sync(validLayoutKeys.flatMap(key => {
            const element = this.slots.get(`visual-${key}`)?.[0];
            return element ? [{ element, attributes: { 'geotag-place': place } }] : [];
        }));
    }

    disconnectedCallback() {
        this.defaults.disconnect();
        super.disconnectedCallback();
    }

    protected render() {
        const visual = this.visualSlot('', true);
        return html`<div class="container" part="container">
            <div class=${`coral-pictorial ${this.trait ?? 'plain'} ${this.layout ?? 'normal'}`} part="base card">
                <div class="layer visual" part="visual">${visual ? html`<slot name=${visual}></slot>` : nothing}</div>
                <div class="layer textual" part="textual">
                    <div class="info-actions" part="info">
                        <slot name="heading"></slot>
                        <slot name="body"></slot>
                        ${this.slots.has('actions') || this.slots.has('cta') ? html`<div class="actions-with-cta" part="actions">
                            <slot name="cta"></slot><slot name="actions"></slot>
                        </div>` : nothing}
                    </div>
                </div>
            </div>
        </div>`;
    }
}

function compute(src: string | null | undefined, fallback?: number) {
    const value = src?.trim();
    if (!value) {
        return fallback;
    }

    const numberPattern = '[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)';
    const fraction = value.match(new RegExp(`^(${ numberPattern })\\s*\\/\\s*(${ numberPattern })$`));
    const result = fraction
        ? Number(fraction[1]) / Number(fraction[2])
        : new RegExp(`^${ numberPattern }$`).test(value) ? Number(value) : NaN;

    return Number.isFinite(result) ? result : fallback;
}
