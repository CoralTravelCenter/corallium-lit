import { defineCustomElement } from "vue";
import CoralButton from "./CoralButton.vue";
import CoralMainBanner from "./CoralMainBanner.vue";
import CoralButtonGroup from "./CoralButtonGroup.vue";

export function defineCustomElements() {
    customElements.define('coral-button', defineCustomElement(CoralButton));
    customElements.define('coral-button-group', defineCustomElement(CoralButtonGroup));
    customElements.define('coral-main-banner', defineCustomElement(CoralMainBanner));
}
