import { html, unsafeCSS, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import styles from './CoralTag/CoralTag.less?inline';
import { ThemedElement } from '../theme';

@customElement('coral-tag')
export class CoralTag extends ThemedElement {
    static styles = unsafeCSS(styles);
    @property({ reflect: true }) accessor icon: string | undefined;

    protected render() {
        return html`<div class=${this.dark ? "coral-tag dark" : "coral-tag"} part="base">
            ${this.icon ? html`<coral-icon part="icon" theme=${this.dark ? "dark" : "light"} icon=${this.icon} icon-size="1lh" symbol-size="1lh" fore-color="currentColor" back-color="transparent" aria-hidden="true"></coral-icon>` : nothing}
            <slot></slot>
        </div>`;
    }
}
