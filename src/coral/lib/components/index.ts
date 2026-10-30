import { defineCustomElement } from "vue";
import CoralButton from "./CoralButton/CoralButton.vue";
import CoralMainBanner from "./CoralMainBanner/CoralMainBanner.vue";
import CoralButtonGroup from "./CoralButtonGroup/CoralButtonGroup.vue";
import CoralImage from "./CoralImage/CoralImage.vue";
import CoralIntro from "./CoralIntro/CoralIntro.vue";
import CoralIcon from "./CoralIcon/CoralIcon.vue";
import CoralContact from "./CoralContact/CoralContact.vue";
import CoralContactGeneric from "./CoralContactGeneric/CoralContactGeneric.vue";
import CoralContactList from "./CoralContactList/CoralContactList.vue";
import CoralPictorial from "./CoralPictorial/CoralPictorial.vue";
import CoralTag from "./CoralTag/CoralTag.vue";
import CoralCollection from "./CoralCollection/CoralCollection.vue";
import CoralPager from "./CoralPager/CoralPager.vue";
import CoralNavButton from "./CoralNavButton/CoralNavButton.vue";
import CoralSlider from "./CoralSlider/CoralSlider.vue";
import CoralSlide from "./CoralSlide/CoralSlide.vue";
import CoralPopup from "./CoralPopup/CoralPopup.vue";
import CoralTimer from "./CoralTimer/CoralTimer.vue";
import CoralBubble from "./CoralBubble/CoralBubble.vue";
import CoralAside from "./CoralAside/CoralAside.vue";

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
