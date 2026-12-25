import { html, unsafeCSS, type PropertyValues } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { validButtonSizes, validLayoutKeys, type ButtonShape, type ButtonTrait, type ResponsiveButtonSize } from '@/common/types';
import styles from '@components/CoralButton/styles/index.less?inline';
import { ThemedElement } from '@lib/theme';
import { IconFilter } from '@lib/filter';
import type { CoralButtonGroup } from '@components/CoralButtonGroup/CoralButtonGroup';

@customElement('coral-button')
export class CoralButton extends ThemedElement {
    static styles = unsafeCSS(styles);
    /** Вариант оформления кнопки. */
    @property({ reflect: true }) accessor trait: ButtonTrait | undefined;
    /** Форма кнопки. */
    @property({ reflect: true }) accessor shape: ButtonShape | undefined;
    /** Размер кнопки. Укажите от одного до пяти значений small, medium или large через /, например small / medium / large. */
    @property({ reflect: true }) accessor size: ResponsiveButtonSize | undefined;
    /** Имя иконки перед текстом кнопки. */
    @property({ attribute: 'icon-prefix', reflect: true }) accessor iconPrefix: string | undefined;
    /** Имя иконки после текста кнопки. */
    @property({ attribute: 'icon-suffix', reflect: true }) accessor iconSuffix: string | undefined;
    /** Выделяет основную кнопку в группе оформлением primary-trait. */
    @property({ type: Boolean, reflect: true, useDefault: true }) accessor primary = false;
    /** Отключает действие кнопки. */
    @property({ type: Boolean, reflect: true, useDefault: true }) accessor disabled = false;
    @query('slot') private accessor actionSlot!: HTMLSlotElement;
    private readonly filter = new IconFilter();
    private readonly inherited = new Set<string>();
    private applyingDefaults = false;
    private action?: HTMLElement;
    private addedPart = false;
    private ownsDisabled = false;
    private readonly externalDisabled = new WeakSet<Element>();
    private readonly original = new Map<string, string | null>();
    private readonly actionObserver = new MutationObserver(records => {
        this.remember(records);
        this.enforceAnchor();
    });

    constructor() {
        super();
        this.addEventListener('click', this.preventDisabled, true);
        this.addEventListener('auxclick', this.preventDisabled, true);
    }

    attributeChangedCallback(name: string, previous: string | null, value: string | null) {
        if (!this.applyingDefaults) this.inherited.delete(name);
        super.attributeChangedCallback(name, previous, value);
    }

    // The nearest group owns trait. Shape and size remain overridable defaults.
    private syncGroup(group: CoralButtonGroup | null) {
        if (group) {
            this.trait = (this.primary ? group.primaryTrait : group.trait) || undefined;
            this.inherited.add('trait');
        } else if (this.inherited.delete('trait')) {
            this.removeAttribute('trait');
        }
        const defaults = {
            shape: group?.shape,
            size: group?.size
        };
        for (const name of ['shape', 'size'] as const) {
            // A JS override can precede Lit's reflection to the host attribute.
            const current = this[name];
            if (current != null && (!this.inherited.has(name) || current !== this.getAttribute(name))) {
                this.inherited.delete(name);
                continue;
            }
            const value = defaults[name];
            if (value == null) {
                this.removeAttribute(name);
                this.inherited.delete(name);
            } else {
                if (current !== value) this.setAttribute(name, value);
                this.inherited.add(name);
            }
        }
    }

    protected update(changed: PropertyValues<this>) {
        this.applyingDefaults = true;
        try {
            if (this.isConnected) this.syncGroup(this.closest<CoralButtonGroup>('coral-button-group'));
            super.update(changed);
        } finally {
            this.applyingDefaults = false;
        }
    }

    private preventDisabled(event: Event) {
        const a = this.action;
        if (a instanceof HTMLAnchorElement && event.composedPath().includes(a)
            && (this.disabled || a.hasAttribute('disabled') || a.getAttribute('aria-disabled') === 'true')) {
            event.preventDefault();
            event.stopImmediatePropagation();
        }
    }

    private remember(records: MutationRecord[]) {
        for (const { attributeName: name, target } of records) {
            if (!name || !(target instanceof Element)) continue;
            if (name === 'disabled') {
                this.ownsDisabled = false;
                this.externalDisabled.add(target);
            } else if (this.original.has(name)) this.original.set(name, target.getAttribute(name));
        }
    }

    private enforceAnchor() {
        const a = this.action;
        if (!(a instanceof HTMLAnchorElement) || !this.disabled) return;
        for (const [name, value] of [['aria-disabled', 'true'], ['tabindex', '-1']] as const) {
            if (!this.original.has(name)) this.original.set(name, a.getAttribute(name));
            if (a.getAttribute(name) !== value) a.setAttribute(name, value);
        }
        this.actionObserver.takeRecords();
    }

    private restoreAction() {
        if (!this.action) return;
        for (const [name, value] of this.original) {
            if (value === null) this.action.removeAttribute(name);
            else this.action.setAttribute(name, value);
        }
        this.original.clear();
        if (this.ownsDisabled) this.action.removeAttribute('disabled');
        this.ownsDisabled = false;
    }

    private syncAction(next?: HTMLElement) {
        this.remember(this.actionObserver.takeRecords());
        this.actionObserver.disconnect();
        if (next !== this.action || !this.disabled) this.restoreAction();
        if (next !== this.action) {
            if (this.addedPart && this.action) {
                const remaining = this.action.getAttribute('part')?.split(/\s+/).filter(token => token && token !== 'action');
                if (remaining?.length) this.action.setAttribute('part', remaining.join(' '));
                else this.action.removeAttribute('part');
            }
            this.addedPart = !!next && !next.matches('[part~="action"]');
            this.action = next;
        }
        if (next) {
            if (this.addedPart && !next.matches('[part~="action"]')) next.setAttribute('part', ((next.getAttribute('part') ?? '') + ' action').trim());
            if (this.disabled && !next.hasAttribute('disabled') && !this.externalDisabled.has(next)) {
                next.setAttribute('disabled', '');
                this.ownsDisabled = true;
            }
            this.enforceAnchor();
            this.actionObserver.observe(next, { attributeFilter: ['disabled', 'aria-disabled', 'tabindex'] });
        }
        const target = this.iconPrefix || this.iconSuffix ? next : undefined;
        this.style.setProperty('--coral-button-icon-filter-unique-url', this.filter.sync(target, {
            'icon-prefix': this.iconPrefix, 'icon-suffix': this.iconSuffix
        }));
    }

    private syncSlot() {
        if (!this.isConnected) return;
        const next = this.actionSlot.assignedElements().find(el => el.matches('button, a')) as HTMLElement | undefined;
        if (next !== this.action) this.syncAction(next);
    }

    protected updated(changed: PropertyValues = new Map()) {
        super.updated();
        if (!this.isConnected) return;
        const sizes = this.size?.trim().split(/\s*\/\s*/) ?? [];
        const allowed: readonly string[] = validButtonSizes;
        if (sizes.length && sizes.length <= validLayoutKeys.length && sizes.every(size => allowed.includes(size))) {
            this.dataset.coralSizes = sizes.map((size, i) => `${i + 1}-${size}`).join(' ');
        } else this.removeAttribute('data-coral-sizes');
        this.classList.toggle('dark', this.dark);
        if (!this.action) this.syncSlot();
        else if (changed.has('disabled') || changed.has('iconPrefix') || changed.has('iconSuffix')) {
            this.syncAction(this.action);
        }
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        this.syncAction();
        this.syncGroup(null);
    }

    protected render() {
        return html`<slot @slotchange=${this.syncSlot}>[Missing "action" element <strong>&lt;button&gt;</strong> or <strong>&lt;a&gt;</strong>]</slot>`;
    }
}
