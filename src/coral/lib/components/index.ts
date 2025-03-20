import { defineCustomElement } from "vue";
import CoralButton from "./CoralButton.vue";
import CoralMainBanner from "./CoralMainBanner.vue";

export function defineCustomElements() {
    customElements.define('coral-button', defineCustomElement(CoralButton));
    customElements.define('coral-main-banner', defineCustomElement(CoralMainBanner));
}
