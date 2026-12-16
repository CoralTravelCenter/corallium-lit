import { html, unsafeCSS } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { validButtonSizes, validLayoutKeys, type ButtonShape, type ButtonTrait, type ResponsiveButtonSize } from '../../../common/types';
import styles from './CoralButton/styles/index.less?inline';
import { ThemedElement } from '../theme';
import { IconFilter } from '../filter';
import type { CoralButtonGroup } from './button-group';

@customElement('coral-button')
export class CoralButton extends ThemedElement {
    static styles = unsafeCSS(styles);
    @property({ reflect: true }) accessor trait: ButtonTrait | undefined;
    @property({ reflect: true }) accessor shape: ButtonShape | undefined;
    @property({ reflect: true }) accessor size: ResponsiveButtonSize | undefined;
    @property({ attribute: 'icon-prefix', reflect: true }) accessor iconPrefix: string | undefined;
    @property({ attribute: 'icon-suffix', reflect: true }) accessor iconSuffix: string | undefined;
    @property({ type: Boolean, reflect: true, useDefault: true }) accessor primary = false;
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

    // Only the nearest group supplies defaults. A consumer write takes ownership.
    private syncGroup(group: CoralButtonGroup | null) {
        const defaults = {
            trait: this.primary ? group?.primaryTrait ?? group?.trait : group?.trait,
            shape: group?.shape,
            size: group?.size
        };
        this.applyingDefaults = true;
        try {
            for (const [name, value] of Object.entries(defaults)) {
                if (!this.inherited.has(name) && this.hasAttribute(name)) continue;
                if (value == null) {
                    this.removeAttribute(name);
                    this.inherited.delete(name);
                } else {
                    if (this.getAttribute(name) !== value) this.setAttribute(name, value);
                    this.inherited.add(name);
                }
            }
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

    protected updated() {
        super.updated();
        if (!this.isConnected) return;
        this.syncGroup(this.closest<CoralButtonGroup>('coral-button-group'));
        const sizes = this.size?.trim().split(/\s*\/\s*/) ?? [];
        const allowed: readonly string[] = validButtonSizes;
        if (sizes.length && sizes.length <= validLayoutKeys.length && sizes.every(size => allowed.includes(size))) {
            this.dataset.coralSizes = sizes.map((size, i) => `${i + 1}-${size}`).join(' ');
        } else this.removeAttribute('data-coral-sizes');
        this.classList.toggle('dark', this.dark);
        this.syncAction(this.actionSlot.assignedElements().find(el => el.matches('button, a')) as HTMLElement | undefined);
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        this.syncAction();
        this.syncGroup(null);
    }

    protected render() {
        return html`<slot @slotchange=${() => this.requestUpdate()}>[Missing "action" element <strong>&lt;button&gt;</strong> or <strong>&lt;a&gt;</strong>]</slot>`;
    }
}
