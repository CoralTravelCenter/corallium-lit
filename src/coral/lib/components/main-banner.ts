import { html, unsafeCSS, nothing } from 'lit';
import { customElement, query } from 'lit/decorators.js';
import styles from './CoralMainBanner/CoralMainBanner.less?inline';
import { ResponsiveElement } from '../responsive';
import { IconFilter } from '../filter';

@customElement('coral-main-banner')
export class CoralMainBanner extends ResponsiveElement {
    static styles = unsafeCSS(styles);
    @query('.landmark') private accessor landmark!: HTMLElement | null;
    private readonly filter = new IconFilter();

    protected updated() {
        super.updated();
        const url = this.filter.sync(this.landmark ?? undefined, { 'icon-prefix': 'ui--map--solid' });
        this.style.setProperty('--coral-main-banner-icon-filter-unique-url', url);
    }

    disconnectedCallback() {
        this.filter.clear();
        super.disconnectedCallback();
    }

    protected render() {
        const suffix = this.dark ? '-dark' : '-light';
        const visual = this.visualSlot(suffix) ?? `visual-undefined${suffix}`;
        const image = this.slots.get(visual)?.[0];
        const tone = image?.getAttribute('tone') || image?.getAttribute('mood');
        return html`<div class="coral-main-banner" part="root base" role="region" aria-label="Главный баннер">
            <div class="stack" part="stack">
                <div class="layer visual" part="visual"><slot name=${visual}></slot></div>
                ${this.slots.has('geotag') ? html`<div class="layer geotag" part="geotag">
                    <div class="landmark" part="landmark" icon-prefix="ui--map--solid" aria-label="Геометка">
                        <slot name="geotag"></slot>
                    </div>
                </div>` : nothing}
                <div class="layer info" part="info">
                    <div class=${tone === 'dark' ? 'wording light' : 'wording dark'} part="wording">
                        ${['preface', 'line', 'subline'].map(name => this.slots.has(name) ? html`<slot name=${name}></slot>` : nothing)}
                    </div>
                    ${this.slots.has('actions') ? html`<slot name="actions" part="actions"></slot>` : nothing}
                </div>
            </div>
        </div>`;
    }
}
