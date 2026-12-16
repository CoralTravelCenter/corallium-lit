import { html, unsafeCSS, LitElement } from 'lit';
import { customElement } from 'lit/decorators.js';
import styles from './CoralSlide/CoralSlide.less?inline';

@customElement('coral-slide')
export class CoralSlide extends LitElement {
    static styles = unsafeCSS(styles);

    protected render() {
        return html`<div class="coral-slide" part="base"><slot></slot></div>`;
    }
}
