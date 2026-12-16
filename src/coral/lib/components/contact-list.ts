import { html, unsafeCSS } from 'lit';
import { customElement } from 'lit/decorators.js';
import styles from './CoralContactList/CoralContactList.less?inline';
import * as tokens from '../../styling/figma-vars.js';
import { ThemedElement } from '../theme';

@customElement('coral-contact-list')
export class CoralContactList extends ThemedElement {
    static styles = unsafeCSS(styles);

    protected updated() {
        super.updated();
        this.style.setProperty('--coral-contact-list-text-color', this.dark
            ? tokens.color_text_dark__dark : tokens.color_text_dark__light);
    }

    protected render() {
        return html`<div class="list-container" part="base container">
            <slot name="heading"></slot>
            <div class="coral-contact-list" part="list"><slot></slot></div>
        </div>`;
    }
}
