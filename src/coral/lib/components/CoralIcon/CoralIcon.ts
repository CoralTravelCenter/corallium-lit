import { unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { ButtonShape } from '@/common/types';
import * as tokens from '@styles/figma-vars.js';
import styles from './CoralIcon.less?inline';
import { ThemedElement } from '@lib/theme';
import { IconFilter } from '@lib/filter';

@customElement('coral-icon')
export class CoralIcon extends ThemedElement {
    static styles = unsafeCSS(styles);
    /** Имя иконки из каталога. */
    @property({ reflect: true }) accessor icon = '';
    /** Адрес файла иконки. Имеет приоритет перед icon. */
    @property({ reflect: true, useDefault: true }) accessor src = '';
    /** Форма подложки иконки. */
    @property({ reflect: true, useDefault: true }) accessor shape: ButtonShape = 'pill';
    /** Размер подложки иконки. */
    @property({ attribute: 'icon-size', reflect: true }) accessor iconSize: string | undefined;
    /** Размер символа внутри подложки. */
    @property({ attribute: 'symbol-size', reflect: true }) accessor symbolSize: string | undefined;
    /** Цвет подложки. */
    @property({ attribute: 'back-color', reflect: true }) accessor backColor: string | undefined;
    /** Цвет символа. */
    @property({ attribute: 'fore-color', reflect: true }) accessor foreColor: string | undefined;
    private readonly filter = new IconFilter();

    constructor() {
        super();
        this.addEventListener('transitionend', event => {
            if (event.target !== this || event.pseudoElement || event.propertyName !== 'color') return;
            const key = '--coral-icon-repaint-transform';
            this.style.setProperty(key, this.style.getPropertyValue(key) === 'translateZ(0)' ? 'none' : 'translateZ(0)');
        });
    }

    protected updated() {
        super.updated();
        this.style.setProperty('--icon-size', this.iconSize ?? '');
        this.style.setProperty('--symbol-size', this.symbolSize ?? '');
        this.style.setProperty('--fore-color', this.foreColor ?? '');
        this.style.setProperty('--back-color', this.backColor ?? '');
        this.style.setProperty('--fore-default-color', this.dark ? tokens.color_text_highlight__dark : tokens.color_text_highlight__light);
        this.style.setProperty('--back-default-color', this.dark ? tokens.footer_color_header_bg_accent_alt__dark : tokens.footer_color_header_bg_accent_alt__light);
        this.style.setProperty('--coral-icon-back-border-radius', this.shape === 'rounded' ? tokens.border_radius_s_m : '50%');
        const src = this.src?.trim();
        this.style.setProperty('--coral-icon-fit', src ? 'cover' : 'contain');
        const icon = src ? { src } : this.icon;
        this.style.setProperty('--coral-icon-icon-filter-unique-url', this.filter.sync(icon ? this : undefined, { icon }));
    }

    disconnectedCallback() {
        this.filter.clear();
        super.disconnectedCallback();
    }
}
