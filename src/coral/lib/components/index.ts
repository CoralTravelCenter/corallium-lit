import { defineCustomElement } from "vue";
import CoralButton from "./CoralButton.vue";
import CoralMainBanner from "./CoralMainBanner.vue";
import CoralButtonGroup from "./CoralButtonGroup.vue";
import CoralImage from "./CoralImage.vue";
import CoralIntro from "./CoralIntro.vue";

export function defineCustomElements() {
    customElements.define('coral-button', defineCustomElement(CoralButton));
    customElements.define('coral-button-group', defineCustomElement(CoralButtonGroup));
    customElements.define('coral-main-banner', defineCustomElement(CoralMainBanner));
    customElements.define('coral-image', defineCustomElement(CoralImage));
    customElements.define('coral-intro', defineCustomElement(CoralIntro));
}
