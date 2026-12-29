import { html, nothing, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import styles from './CoralBenefit.less?inline';
import { ThemedElement } from '@lib/theme';
import { classMap } from 'lit/directives/class-map.js';

@customElement('coral-benefit')
export class CoralBenefit extends ThemedElement {
    static styles = unsafeCSS(styles);
    /** Вариант оформления. */
    @property({ reflect: true, useDefault: true }) accessor variant: 'light' | 'accent' | 'white' = 'light';
    /** Вариант header располагает иконку рядом с заголовком. */
    @property({ reflect: true, useDefault: true }) accessor layout: 'default' | 'header' = 'default';

    protected render() {
        const slots = new Set(Array.from(this.children, child => child.slot));
        const header = this.layout === 'header';
        const classes = classMap({
            dark: this.dark,
            accent: this.variant === 'accent',
            white: this.variant === 'white',
            header
        });
        const icon = html`<span ?hidden=${!slots.has('icon')} class="icon" part="icon" aria-hidden="true">
            <slot name="icon" @slotchange=${() => this.requestUpdate()}></slot>
        </span>`;
        const headline = html`<div ?hidden=${!slots.has('headline')} class="headline" part="headline">
            <slot name="headline" @slotchange=${() => this.requestUpdate()}></slot>
        </div>`;
        return html`<div class="benefit ${classes}" part="base">
            <div class="content" part="content">
                ${header ? html`<div class="header-row" ?hidden=${!slots.has('icon') && !slots.has('headline')}>
                    ${icon}${headline}
                </div>` : headline}
                <div class="text" part="text"><slot></slot></div>
            </div>
            ${header ? nothing : icon}
        </div>`;
    }
}
