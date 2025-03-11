import { defineCustomElement } from "vue";
import CoralButton from "./CoralButton.vue";

export function defineCustomElements() {
    customElements.define('coral-button', defineCustomElement(CoralButton));
}
