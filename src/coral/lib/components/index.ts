import { defineCustomElement } from "vue";
import CoralButton from "./CoralButton.vue";
import CoralMainBanner from "./CoralMainBanner.vue";
import CoralButtonGroup from "./CoralButtonGroup.vue";
import CoralImage from "./CoralImage.vue";
import CoralIntro from "./CoralIntro.vue";
import CoralIcon from "./CoralIcon.vue";
import CoralContact from "./CoralContact.vue";
import CoralContactGeneric from "./CoralContactGeneric.vue";
import CoralContactList from "./CoralContactList.vue";
import CoralPictorial from "./CoralPictorial.vue";
import CoralTag from "./CoralTag.vue";
import CoralCollection from "./CoralCollection.vue";
import CoralPager from "./CoralPager.vue";
import CoralNavButton from "./CoralNavButton.vue";
import CoralSlider from "./CoralSlider.vue";
import CoralSlide from "./CoralSlide.vue";
import CoralPopup from "./CoralPopup.vue";
import CoralTimer from "./CoralTimer.vue";
import CoralBubble from "./CoralBubble.vue";
import CoralAside from "./CoralAside.vue";

const customElementsRegistry = [
    ['coral-button', CoralButton],
    ['coral-button-group', CoralButtonGroup],
    ['coral-main-banner', CoralMainBanner],
    ['coral-image', CoralImage],
    ['coral-intro', CoralIntro],
    ['coral-icon', CoralIcon],
    ['coral-tag', CoralTag],
    ['coral-contact', CoralContact],
    ['coral-contact-generic', CoralContactGeneric],
    ['coral-contact-list', CoralContactList],
    ['coral-pictorial', CoralPictorial],
    ['coral-nav-button', CoralNavButton],
    ['coral-slider', CoralSlider],
    ['coral-slide', CoralSlide],
    ['coral-pager', CoralPager],
    ['coral-collection', CoralCollection],
    ['coral-popup', CoralPopup],
    ['coral-timer', CoralTimer],
    ['coral-bubble', CoralBubble],
    ['coral-aside', CoralAside],
] as const;

export function defineCustomElements() {
    for (const [tagName, component] of customElementsRegistry) {
        if (!customElements.get(tagName)) {
            customElements.define(tagName, defineCustomElement(component));
        }
    }
}
