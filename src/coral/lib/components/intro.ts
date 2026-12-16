import { html, unsafeCSS } from 'lit';
import { customElement } from 'lit/decorators.js';
import styles from './CoralIntro/CoralIntro.less?inline';
import { ThemedElement } from '../theme';
import * as tokens from '../../styling/figma-vars.js';

@customElement('coral-intro')
export class CoralIntro extends ThemedElement {
    static styles = unsafeCSS(styles);

    protected updated() {
        super.updated();
        this.style.setProperty('--coral-intro-text-color', this.dark ? tokens.color_text_dark__dark : tokens.color_text_dark__light);
    }

    protected render() {
        return html`<div class="coral-intro" part="root base" role="region" aria-label="Вводный блок">
            <slot name="heading" part="heading"></slot>
            <slot name="body" part="body"></slot>
            <slot name="actions" part="actions"></slot>
        </div>`;
    }
}
