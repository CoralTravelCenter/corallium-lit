import { defineCustomElement } from "vue";
import CoralButton from "./CoralButton.vue";
import CoralMainBanner from "./CoralMainBanner.vue";
import CoralButtonGroup from "./CoralButtonGroup.vue";
import CoralImage from "./CoralImage.vue";
import CoralIntro from "./CoralIntro.vue";
import CoralIcon from "./CoralIcon.vue";
import CoralContact from "./CoralContact.vue";
import CoralContactList from "./CoralContactList.vue";
import CoralContactGeneric from "./CoralContactGeneric.vue";
import CoralPictorial from "./CoralPictorial.vue";
import CoralTag from "./CoralTag.vue";
import CoralCollection from "./CoralCollection.vue";
import CoralPager from "./CoralPager.vue";
import CoralNavButton from "./CoralNavButton.vue";

export function defineCustomElements() {
    customElements.define('coral-button', defineCustomElement(CoralButton));
    customElements.define('coral-button-group', defineCustomElement(CoralButtonGroup));
    customElements.define('coral-main-banner', defineCustomElement(CoralMainBanner));
    customElements.define('coral-image', defineCustomElement(CoralImage));
    customElements.define('coral-intro', defineCustomElement(CoralIntro));
    customElements.define('coral-icon', defineCustomElement(CoralIcon));
    customElements.define('coral-tag', defineCustomElement(CoralTag));
    customElements.define('coral-contact', defineCustomElement(CoralContact));
    customElements.define('coral-contact-list', defineCustomElement(CoralContactList));
    customElements.define('coral-contact-generic', defineCustomElement(CoralContactGeneric));
    customElements.define('coral-pictorial', defineCustomElement(CoralPictorial));
    customElements.define('coral-nav-button', defineCustomElement(CoralNavButton));
    customElements.define('coral-pager', defineCustomElement(CoralPager));
    customElements.define('coral-collection', defineCustomElement(CoralCollection));
}
