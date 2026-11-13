// <script src="/corallium-loader.js" defer></script>
(() => {
    // Keep in sync with src/coral/lib/components/index.ts.
    const tags = [
        'coral-feature', 'coral-benefit', 'coral-tabs', 'coral-tab',
        'coral-page-nav', 'coral-button', 'coral-button-group', 'coral-main-banner',
        'coral-image', 'coral-intro', 'coral-icon', 'coral-tag',
        'coral-contact', 'coral-contact-generic', 'coral-contact-list', 'coral-pictorial',
        'coral-nav-button', 'coral-slider', 'coral-slide', 'coral-pager',
        'coral-collection', 'coral-popup', 'coral-timer', 'coral-bubble',
        'coral-aside', 'coral-accordion', 'coral-promo', 'coral-tooltip',
    ];
    if (document.querySelector(tags.join(','))) {
        const script = document.createElement('script');
        script.src = 'https://b2ccdn.coral.ru/content/lib/corallium/corallium.js';
        document.head.append(script);
    }
})();
