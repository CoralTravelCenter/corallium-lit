import { html, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import styles from './CoralBenefit/CoralBenefit.less?inline';
import { ThemedElement } from '../theme';
import { classMap } from 'lit/directives/class-map.js';

@customElement('coral-benefit')
export class CoralBenefit extends ThemedElement {
    static styles = unsafeCSS(styles);
    @property({ reflect: true, useDefault: true }) accessor variant: 'light' | 'accent' = 'light';

    protected render() {
        const slots = new Set(Array.from(this.children, child => child.slot));
        return html`<div class="benefit ${classMap({ dark: this.dark, accent: this.variant === 'accent' })}" part="base">
            <div class="content" part="content">
                <div style=${slots.has('headline') ? '' : 'display:none'} class="headline" part="headline">
                    <slot name="headline" @slotchange=${() => this.requestUpdate()}></slot>
                </div>
                <div class="text" part="text"><slot></slot></div>
            </div>
            <span style=${slots.has('icon') ? '' : 'display:none'} class="icon" part="icon" aria-hidden="true">
                <slot name="icon" @slotchange=${() => this.requestUpdate()}></slot>
            </span>
        </div>`;
    }
}
