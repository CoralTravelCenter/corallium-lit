import {defineCustomElement} from "vue";
import CoralButton from "./CoralButton/CoralButton.ce.vue";
import CoralMainBanner from "./CoralMainBanner/CoralMainBanner.ce.vue";
import CoralButtonGroup from "./CoralButtonGroup/CoralButtonGroup.ce.vue";
import CoralImage from "./CoralImage/CoralImage.ce.vue";
import CoralIntro from "./CoralIntro/CoralIntro.ce.vue";
import CoralIcon from "./CoralIcon/CoralIcon.ce.vue";
import CoralContact from "./CoralContact/CoralContact.ce.vue";
import CoralContactGeneric from "./CoralContactGeneric/CoralContactGeneric.ce.vue";
import CoralContactList from "./CoralContactList/CoralContactList.ce.vue";
import CoralPictorial from "./CoralPictorial/CoralPictorial.ce.vue";
import CoralTag from "./CoralTag/CoralTag.ce.vue";
import CoralCollection from "./CoralCollection/CoralCollection.ce.vue";
import CoralPager from "./CoralPager/CoralPager.ce.vue";
import CoralNavButton from "./CoralNavButton/CoralNavButton.ce.vue";
import CoralSlider from "./CoralSlider/CoralSlider.ce.vue";
import CoralSlide from "./CoralSlide/CoralSlide.ce.vue";
import CoralPopup from "./CoralPopup/CoralPopup.ce.vue";
import CoralTimer from "./CoralTimer/CoralTimer.ce.vue";
import CoralBubble from "./CoralBubble/CoralBubble.ce.vue";
import CoralAside from "./CoralAside/CoralAside.ce.vue";
import CoralFeature from './CoralFeature/CoralFeature.ce.vue';
import CoralBenefit from './CoralBenefit/CoralBenefit.ce.vue';
import CoralTabs from './CoralTabs/CoralTabs.ce.vue';
import CoralTab from './CoralTab/CoralTab.ce.vue';
import CoralPageNav from './CoralPageNav/CoralPageNav.ce.vue';
import CoralAccordion from "./CoralAccordion/CoralAccordion.ce.vue";
import CoralPromo from "./CoralPromo/CoralPromo.ce.vue";
import CoralTooltip from "./CoralTooltip/CoralTooltip.ce.vue";


const customElementsRegistry = [
    ['coral-feature', CoralFeature],
    ['coral-benefit', CoralBenefit],
    ['coral-tabs', CoralTabs],
    ['coral-tab', CoralTab],
    ['coral-page-nav', CoralPageNav],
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
    ['coral-accordion', CoralAccordion],
    ['coral-promo', CoralPromo],
    ['coral-tooltip', CoralTooltip]
] as const;

export function defineCustomElements() {
    for (const [tagName, component] of customElementsRegistry) {
        if (!customElements.get(tagName)) {
            customElements.define(tagName, defineCustomElement(component));
        }
    }
}
