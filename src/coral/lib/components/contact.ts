import { html, unsafeCSS } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import styles from './CoralContact/CoralContact.less?inline';
import * as tokens from '../../styling/figma-vars.js';
import { ThemedElement } from '../theme';

@customElement('coral-contact')
export class CoralContact extends ThemedElement {
    static styles = unsafeCSS(styles);
    @state() private accessor hasIcon = false;
    @state() private accessor hasAction = false;

    private onSlotChange(event: Event) {
        const slot = event.currentTarget as HTMLSlotElement;
        const populated = slot.assignedElements().length > 0;
        if (slot.name === 'icon') this.hasIcon = populated;
        if (slot.name === 'action-button') this.hasAction = populated;
    }

    protected updated() {
        super.updated();
        this.style.setProperty('--coral-contact-back-color', this.dark
            ? tokens.footer_color_header_bg_elevation_level_2__dark : tokens.footer_color_header_bg_elevation_level_2__light);
        this.style.setProperty('--coral-contact-action-link-color', this.dark
            ? tokens.color_text_highlight__dark : tokens.color_text_highlight__light);
        this.style.setProperty('--coral-contact-text-color', this.dark
            ? tokens.color_text_dark__dark : tokens.color_text_dark__light);
    }

    protected render() {
        const classes = classMap({ 'has-icon': this.hasIcon, 'has-action': this.hasAction });
        return html`<div class="coral-contact ${classes}" part="base card">
            <slot name="icon" @slotchange=${this.onSlotChange}></slot>
            <div class="info-action" part="content">
                <div class="info" part="info">
                    <slot name="action-link"></slot>
                    <slot name="details"></slot>
                </div>
                <slot name="action-button" @slotchange=${this.onSlotChange}></slot>
            </div>
        </div>`;
    }
}
