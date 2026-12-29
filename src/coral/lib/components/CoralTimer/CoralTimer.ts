import { html, unsafeCSS, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { ThemedElement } from '@lib/theme';
import styles from './CoralTimer.less?inline';

function deadline(value: string) {
    const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!dateOnly) return value.trim() ? Date.parse(value) : NaN;
    const [, year, month, day] = dateOnly;
    const date = new Date(0);
    date.setFullYear(Number(year), Number(month) - 1, Number(day));
    date.setHours(23, 59, 59, 999);
    if (date.getFullYear() !== Number(year) || date.getMonth() !== Number(month) - 1 || date.getDate() !== Number(day)) return NaN;
    return date.getTime();
}

const pluralRules = new Intl.PluralRules('ru');
function plural(value: number, forms: [string, string, string]) {
    const form = pluralRules.select(value);
    return forms[form === 'one' ? 0 : form === 'few' ? 1 : 2];
}

@customElement('coral-timer')
export class CoralTimer extends ThemedElement {
    static styles = unsafeCSS(styles);
    /** Срок действия предложения. Укажите дату или момент времени с часовым поясом. */
    @property({ reflect: true }) accessor timer: string | undefined;
    @state() private accessor seconds = 0;
    private interval?: number;
    private digits = 2;
    private readonly links = new MutationObserver(() => this.requestUpdate());

    connectedCallback() {
        super.connectedCallback();
        this.links.observe(this, { childList: true, subtree: true, attributeFilter: ['slot'] });
        if (this.hasUpdated) this.restart();
    }

    disconnectedCallback() {
        clearInterval(this.interval);
        this.links.disconnect();
        super.disconnectedCallback();
    }

    protected willUpdate(changed: Map<PropertyKey, unknown>) {
        if (changed.has('timer') && this.isConnected) this.restart();
    }

    private restart() {
        clearInterval(this.interval);
        const target = deadline(this.timer ?? '');
        const tick = () => {
            this.seconds = Number.isFinite(target) ? Math.max(0, Math.ceil((target - Date.now()) / 1000)) : 0;
            if (!this.seconds) clearInterval(this.interval);
        };
        tick();
        this.digits = Math.max(2, String(Math.floor(this.seconds / 86400)).length);
        if (this.seconds) this.interval = window.setInterval(tick, 1000);
    }

    protected render() {
        if (!this.seconds) return nothing;
        const days = Math.floor(this.seconds / 86400);
        const hours = Math.floor(this.seconds / 3600) % 24;
        const units = [
            { value: days, label: plural(days, ['день', 'дня', 'дней']) },
            { value: hours, label: plural(hours, ['час', 'часа', 'часов']) },
            { value: Math.floor(this.seconds / 60) % 60, label: 'мин' },
            { value: this.seconds % 60, label: 'сек' }
        ];
        return html`<div class=${this.dark ? 'container dark' : 'container'} part="container base">
            <div class="background" aria-hidden="true"></div>
            <div class="content" part="content">
                <div class="text" part="text-block"><slot name="headline"></slot><slot name="subline"></slot></div>
            </div>
            <div class="countdown" part="countdown-block" role="timer">
                ${units.map((unit, index) => html`
                    ${index ? html`<span class="colon" part="separator" aria-hidden="true">:</span>` : nothing}
                    <div class="item" part="item" style=${index ? nothing : `--digits:${this.digits}`}>
                        <span class="value" part="value">${String(unit.value).padStart(2, '0')}</span>
                        <span class="label" part="label">${unit.label}</span>
                    </div>`)}
            </div>
            ${Array.from(this.children).some(child => child.slot === 'link')
                ? html`<div class="link" part="link"><slot name="link"></slot></div>` : nothing}
        </div>`;
    }
}
