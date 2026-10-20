import { defineCustomElement } from "vue";
import CoralButton from "./CoralButton.vue";
import CoralMainBanner from "./CoralMainBanner.vue";
import CoralButtonGroup from "./CoralButtonGroup.vue";
import CoralImage from "./CoralImage.vue";
import CoralIntro from "./CoralIntro.vue";
import CoralIcon from "./CoralIcon.vue";
import CoralContact from "./CoralContact.vue";
import CoralContactGeneric from "./CoralContactGeneric.vue";
import CoralPictorial from "./CoralPictorial.vue";
import CoralTag from "./CoralTag.vue";
import CoralCollection from "./CoralCollection.vue";
import CoralPager from "./CoralPager.vue";
import CoralNavButton from "./CoralNavButton.vue";

export function defineCustomElements() {
    defineOnce('coral-button', CoralButton);
    defineOnce('coral-button-group', CoralButtonGroup);
    defineOnce('coral-main-banner', CoralMainBanner);
    defineOnce('coral-image', CoralImage);
    defineOnce('coral-intro', CoralIntro);
    defineOnce('coral-icon', CoralIcon);
    defineOnce('coral-tag', CoralTag);
    defineOnce('coral-contact', CoralContact);
    // customElements.define('coral-contact-list', defineCustomElement(CoralContactList));
    defineOnce('coral-contact-generic', CoralContactGeneric);
    defineOnce('coral-pictorial', CoralPictorial);
    defineOnce('coral-nav-button', CoralNavButton);
    defineOnce('coral-pager', CoralPager);
    defineOnce('coral-collection', CoralCollection);
}

function defineOnce(name: string, component: Parameters<typeof defineCustomElement>[0]) {
    if (!customElements.get(name)) {
        customElements.define(name, defineCustomElement(component));
    }
}
