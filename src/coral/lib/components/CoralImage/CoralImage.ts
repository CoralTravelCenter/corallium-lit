import { html, unsafeCSS, nothing, LitElement } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import styles from './CoralImage.less?inline';

@customElement('coral-image')
export class CoralImage extends LitElement {
    static styles = unsafeCSS(styles);
    /** Адрес изображения. */
    @property({ reflect: true }) accessor src: string | undefined;
    /** Текстовая замена изображения. Для декоративного изображения оставьте пустую строку. */
    @property({ reflect: true, useDefault: true }) accessor alt = '';
    /** Текст метки места на изображении. */
    @property({ reflect: true }) accessor geotag: string | undefined;
    /** Положение метки места на изображении. */
    @property({ attribute: 'geotag-place', reflect: true }) accessor geotagPlace: string | undefined;
    /** Положение характеристик на изображении. */
    @property({ attribute: 'features-place', reflect: true }) accessor featuresPlace: string | undefined;
    @query('img') private accessor image!: HTMLImageElement;
    private readonly observer = new MutationObserver(() => this.forwardAttributes());
    private forwarded = new Set<string>();

    connectedCallback() {
        super.connectedCallback();
        this.observer.observe(this, { attributes: true });
        this.requestUpdate();
    }

    disconnectedCallback() {
        this.observer.disconnect();
        super.disconnectedCallback();
    }

    private forwardAttributes() {
        if (!this.image) return;
        const names = new Set(this.getAttributeNames().filter(name =>
            !CoralImage.observedAttributes.includes(name) && !['slot', 'part', 'exportparts'].includes(name)));
        for (const name of this.forwarded) if (!names.has(name)) this.image.removeAttribute(name);
        if (!names.has('loading')) this.image.setAttribute('loading', 'lazy');
        for (const name of names) this.image.setAttribute(name, this.getAttribute(name)!);
        this.forwarded = names;
    }

    protected updated() {
        this.forwardAttributes();
        const style = this.image.parentElement!.style;
        style.setProperty('--coral-image-geotag-place', this.geotagPlace ?? '');
        style.setProperty('--coral-image-features-place', this.featuresPlace ?? '');
    }

    protected render() {
        return html`<div class="coral-image" part="root base">
            <img part="image" loading="lazy" src=${this.src ?? nothing} alt=${this.alt}>
            <slot name="features"></slot>
            ${this.geotag ? html`<div class="tags-grid" part="geotag" aria-label=${`Геометка: ${this.geotag}`}>
                <coral-tag part="geotag-label" icon="ui--map--solid">${this.geotag}</coral-tag>
            </div>` : nothing}
        </div>`;
    }
}
