import { html, css, LitElement } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('coral-tab')
export class CoralTab extends LitElement {
    static styles = css`
        :host { min-width: 0; }
        :host(:not([hidden])) { display: block; }
    `;

    protected render() { return html`<slot></slot>`; }
}
