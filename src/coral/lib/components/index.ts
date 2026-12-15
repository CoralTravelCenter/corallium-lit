import { defineCustomElement, type VueElementConstructor } from "vue";
import { notifyHostMove, refreshInheritedTheme } from "../../../common/useful.ts";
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
import CoralTooltip from "./CoralTooltip/CoralTooltip.ce.vue";


const customElementsRegistry = [
    ['coral-feature', CoralFeature],
    ['coral-benefit', CoralBenefit],
    ['coral-tabs', CoralTabs],
    ['coral-tab', CoralTab],
    ['coral-page-nav', CoralPageNav],
    // Vue resolves the theme provider when upgrading elements already in the DOM.
    ['coral-contact-list', CoralContactList],
    ['coral-contact-generic', CoralContactGeneric],
    ['coral-contact', CoralContact],
    ['coral-button', CoralButton],
    ['coral-button-group', CoralButtonGroup],
    ['coral-main-banner', CoralMainBanner],
    ['coral-image', CoralImage],
    ['coral-intro', CoralIntro],
    ['coral-icon', CoralIcon],
    ['coral-tag', CoralTag],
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
    ['coral-tooltip', CoralTooltip]
] as const;

// Vue 3.5.44 clears _ob on unmount but skips _resolveDef on reconnect.
function withAttributeReconnect(Base: VueElementConstructor<unknown>) {
    return class extends Base {
        #detached?: { observer: MutationObserver; attributes: Map<string, string> };

        disconnectedCallback() {
            const observer: unknown = Reflect.get(this, '_ob');
            if (observer instanceof MutationObserver) {
                this.#detached = {
                    observer,
                    attributes: new Map(Array.from(this.attributes, attr => [attr.name, attr.value]))
                };
            }
            super.disconnectedCallback();
        }

        connectedCallback() {
            if (!this.isConnected) return;
            const previous = this.#detached;
            this.#detached = undefined;
            // Synchronous moves keep Vue's observer and pending mutations intact.
            if (previous && Reflect.get(this, '_ob') === null) {
                // Vue only overwrites _parent when it finds a new Vue ancestor.
                Reflect.set(this, '_parent', null);
                const { observer, attributes } = previous;
                for (const name of new Set([...attributes.keys(), ...this.getAttributeNames()])) {
                    if (attributes.get(name) !== this.getAttribute(name)) this._setAttr(name);
                }
                Reflect.set(this, '_ob', observer);
                observer.observe(this, { attributes: true });
            } else if (previous) {
                refreshInheritedTheme(this);
                notifyHostMove(this);
            }
            super.connectedCallback();
        }
    };
}

export function defineCustomElements() {
    for (const [tagName, component] of customElementsRegistry) {
        if (!customElements.get(tagName)) {
            if (tagName === 'coral-aside') {
                // Site modals live outside the shadow root, and the loader only loads JS.
                const style = document.createElement('style');
                style.textContent = 'body:has(.ant-modal-root > .ant-modal-mask:not(.ant-modal-mask-hidden)) coral-aside { display: none; }';
                document.head.append(style);
            }
            customElements.define(tagName, withAttributeReconnect(defineCustomElement(component)));
        }
    }
}
