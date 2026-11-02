import { defineCustomElement } from 'vue';
import CoralAccordion from './CoralAccordion.vue';
import { accordionConnections } from './group.ts';

// Keep the native boolean API outside Vue's prop reflection: a user toggle must
// update both the property and attribute even when the original prop was absent.
export class CoralAccordionElement extends defineCustomElement(CoralAccordion) {
    get open(): boolean { return this.hasAttribute('open'); }
    set open(value: boolean) { this.toggleAttribute('open', Boolean(value)); }

    connectedCallback() {
        // Preserve assignments made before custom-element registration.
        if (Object.prototype.hasOwnProperty.call(this, 'open')) {
            const open = this.open;
            Reflect.deleteProperty(this, 'open');
            this.open = open;
        }
        super.connectedCallback();
        accordionConnections.get(this)?.(true);
    }

    disconnectedCallback() {
        accordionConnections.get(this)?.(false);
        super.disconnectedCallback();
    }
}
