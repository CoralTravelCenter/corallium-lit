import { html, nothing, unsafeCSS } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import type { ButtonShape } from '@/common/types';
import * as tokens from '@styles/figma-vars.js';
import styles from './CoralNavButton.less?inline';
import { ThemedElement } from '@lib/theme';

const labels = { left: 'Предыдущий элемент', right: 'Следующий элемент', up: 'Вверх', down: 'Вниз' };

@customElement('coral-nav-button')
export class CoralNavButton extends ThemedElement {
    static styles = unsafeCSS(styles);
    /** Направление навигации. Задаёт стандартную иконку и подпись. */
    @property({ reflect: true }) accessor preset: keyof typeof labels | undefined;
    /** Имя иконки вместо стандартной для выбранного направления. */
    @property({ reflect: true }) accessor icon: string | undefined;
    /** Доступное название для программ чтения с экрана. */
    @property({ reflect: true }) accessor label: string | undefined;
    /** Форма кнопки. */
    @property({ reflect: true, useDefault: true }) accessor shape: ButtonShape = 'pill';
    /** Отключает действие кнопки. */
    @property({ type: Boolean, reflect: true, useDefault: true }) accessor disabled = false;
    @query('button') private accessor button!: HTMLButtonElement;
    private readonly attributesObserver = new MutationObserver(() => this.requestUpdate());
    private forwarded = new Set<string>();

    connectedCallback() {
        super.connectedCallback();
        this.attributesObserver.observe(this, { attributes: true });
    }

    disconnectedCallback() {
        this.attributesObserver.disconnect();
        super.disconnectedCallback();
    }

    protected updated() {
        super.updated();
        const forwarded = new Set(this.getAttributeNames().filter(name =>
            !CoralNavButton.observedAttributes.includes(name) && !['part', 'type', 'aria-label', 'style'].includes(name)));
        for (const name of this.forwarded) if (!forwarded.has(name)) this.button.removeAttribute(name);
        for (const name of forwarded) this.button.setAttribute(name, this.getAttribute(name)!);
        this.forwarded = forwarded;
    }

    protected render() {
        const preset = this.preset && Object.prototype.hasOwnProperty.call(labels, this.preset) ? this.preset : undefined;
        const icon = this.icon || (preset && `ui--chevron${preset}--solid`);
        const label = this.getAttribute('aria-label') ?? (this.label || (preset && labels[preset]) || 'Навигация');
        const bg = this.dark ? tokens.color_arrow_bg_light__dark : tokens.color_arrow_bg_light__light;
        const radius = this.shape === 'rounded' ? tokens.border_radius_button : '50%';
        return html`<button type="button" aria-label=${label} ?disabled=${this.disabled}
            style=${`--coral-nav-button-bg-color:${bg};--coral-nav-button-border-radius:${radius};${this.getAttribute('style') ?? ''}`}
            part=${['button', this.getAttribute('part')].filter(Boolean).join(' ')}>
            ${icon ? html`<coral-icon theme=${this.dark ? 'dark' : 'light'} part="icon" aria-hidden="true"
                icon=${icon} icon-size="20px" symbol-size="20px" fore-color="currentColor"
                back-color="transparent"></coral-icon>` : nothing}
        </button>`;
    }
}
