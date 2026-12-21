import { html, unsafeCSS } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { ButtonShape, ButtonTrait, ResponsiveButtonSize } from '@/common/types';
import styles from './CoralButtonGroup.less?inline';
import { ThemedElement } from '@lib/theme';
import type { CoralButton } from '@components/CoralButton/CoralButton';

@customElement('coral-button-group')
export class CoralButtonGroup extends ThemedElement {
    static styles = unsafeCSS(styles);
    /** Оформление обычных кнопок группы. */
    @property({ reflect: true }) accessor trait: ButtonTrait | undefined;
    /** Оформление кнопок группы с атрибутом primary. */
    @property({ attribute: 'primary-trait', reflect: true }) accessor primaryTrait: ButtonTrait | undefined;
    /** Размер кнопки. Укажите от одного до пяти значений small, medium или large через /, например small / medium / large. */
    @property({ reflect: true }) accessor size: ResponsiveButtonSize | undefined;
    /** Форма кнопки. */
    @property({ reflect: true, useDefault: true }) accessor shape: ButtonShape = 'pill';

    protected updated() {
        super.updated();
        for (const button of this.querySelectorAll<CoralButton>('coral-button')) {
            if (button.closest('coral-button-group') === this) button.requestUpdate();
        }
    }

    protected render() {
        return html`<div class="coral-button-group" part="base group"><slot></slot></div>`;
    }
}
