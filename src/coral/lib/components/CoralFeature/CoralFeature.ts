import { html, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import styles from './CoralFeature.less?inline';
import { ThemedElement } from '@lib/theme';
import { classMap } from 'lit/directives/class-map.js';

@customElement('coral-feature')
export class CoralFeature extends ThemedElement {
    static styles = unsafeCSS(styles);
    /** Вариант оформления. */
    @property({ reflect: true, useDefault: true }) accessor variant: 'default' | 'plain' = 'default';

    protected render() {
        const slots = new Set(Array.from(this.children, child => child.slot));
        return html`<div class="feature ${classMap({ dark: this.dark })}" part="base">
            <span style=${slots.has('icon') ? '' : 'display:none'} class="icon" part="icon" aria-hidden="true">
                <slot name="icon" @slotchange=${() => this.requestUpdate()}></slot>
            </span>
            <span class="text" part="text"><slot></slot></span>
        </div>`;
    }
}
