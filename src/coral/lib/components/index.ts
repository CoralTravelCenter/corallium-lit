import { defineCustomElement } from "vue";
import CoralButton from "./CoralButton.vue";

const CoralButtonElement = defineCustomElement(CoralButton);

export { CoralButtonElement };

export function defineCustomElements() {
    customElements.define('coral-button', CoralButtonElement);
}
