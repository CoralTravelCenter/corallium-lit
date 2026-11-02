# Corallium components library

## Feature, benefit, tabs and page navigation

```html
<coral-feature>
    <coral-icon slot="icon" icon="ui--check--regular" icon-size="24px" symbol-size="20px" back-color="transparent"></coral-icon>
    Мгновенное подтверждение
</coral-feature>
<coral-benefit variant="light">
    <coral-icon slot="icon" icon="ui--check--regular" icon-size="40px" symbol-size="24px" back-color="transparent"></coral-icon>
    <h3 slot="headline">Путешествуйте спокойно</h3>
    <p>Поддержка на протяжении всей поездки.</p>
</coral-benefit>
<coral-tabs label="Варианты отдыха">
    <coral-tab>
        <span slot="label">На море</span>
        <p>Отели рядом с пляжем.</p>
    </coral-tab>
    <coral-tab label="В горах">
        <p>Маршруты для активного отдыха.</p>
    </coral-tab>
</coral-tabs>
<coral-page-nav label="На этой странице" top-offset="80">
    <a href="#hotels">Отели</a>
    <a href="#services">Услуги</a>
</coral-page-nav>
<section id="hotels"><h2>Отели</h2></section>
<section id="services"><h2>Услуги</h2></section>
```

All themed components accept `theme="inherit|system|light|dark"`. A feature is an individual compact
item with an optional decorative `icon` slot and default text. Its text wraps when needed.
Parts: `base`, `icon`, `text`. A benefit is an individual card; arrange multiple cards with your own layout.
Slots: optional decorative `icon`, optional `headline`, and default body. Parts: `base`, `content`,
`headline`, `text`, `icon`. `variant="light|accent"` selects its surface. Card spacing responds to its
own container width: compact spacing below 420 px, regular spacing from 420 px. This is an implementation
breakpoint between the supplied card sizes. Icons carry no accessible meaning: include important information in the text.

Tabs accept direct `coral-tab` children. Each panel has a `label` slot containing noninteractive label
markup and a default content slot. The optional `label` attribute supplies a plain-text fallback;
otherwise the fallback is “Вкладка N”. The first panel is selected initially. Click, Enter or Space
activate a tab. Left/Right arrows (following text direction), Home and End move focus and activate;
Tab leaves the tablist for the selected panel. Switching does not change the URL. Inactive panels are
hidden and their content stays mounted. Parts on `coral-tabs`: `base`, `tablist`, `tab`, `panel`.

For valid ARIA relationships, tab buttons and panel wrappers share the tabs shadow root. The original
`coral-tab` elements remain in place; their `slot` attributes are managed internally. Label elements
are temporarily projected as direct children of `coral-tabs`, preserving their DOM identity, markup
and listeners. A marker retains each label's original place. Removing a panel or disconnecting tabs
restores its labels and original panel slot. Do not depend on label parent selectors while tabs are
connected, change the internal slot names, or put interactive controls inside labels. Text changes,
new labels and added/removed direct panels are supported. Independent instances keep their own state.

Page navigation supports window scrolling and accepts direct native `<a href="#id">` elements in its default slot. It stays sticky,
scrolls the page to existing targets, updates the hash and marks the current section with
`aria-current="location"` as the page scrolls. Modified clicks and links without an existing local
target keep their native behavior. `top-offset` is a nonnegative pixel offset for a fixed site header;
the navigation's own height is added to the target offset. Targets must share its document or containing
shadow root. Keep the sticky element in a container spanning the sections, with ancestors that allow
sticky positioning. Native links remain useful before registration. Parts: `base`.
Narrow layouts scroll the link row horizontally. Page scrolling is smooth unless
`prefers-reduced-motion: reduce` is set; links and tabs use the shared motion tokens.

## Accordion

```html
<coral-accordion name="travel-faq" open theme="light">
    <span slot="summary">Какие документы нужны для поездки?</span>
    <p>Проверьте срок действия паспорта и требования страны назначения.</p>
</coral-accordion>
<coral-accordion name="travel-faq" theme="light">
    <span slot="summary">Можно ли изменить бронирование?</span>
    <p>Условия изменения зависят от выбранного тарифа.</p>
</coral-accordion>
<script>
    customElements.whenDefined('coral-accordion').then(() => {
        const accordion = document.querySelector('coral-accordion');
        accordion.addEventListener('toggle', event => {
            const [{ open }] = event.detail;
            console.log('Accordion open:', open);
        });
        accordion.open = false;
    });
</script>
```

Each element contains native `details` / `summary` in its shadow root. Clicking the summary or activating it
with Enter or Space toggles the content. The required `summary` slot supplies its accessible name;
use noninteractive text there. The default slot contains the disclosed content. Optional `icon` replaces the
decorative chevron; it is hidden from assistive technology and rotates with the default icon.
Parts: `base` (details), `summary`, `content`, `icon`. `theme="inherit|system|light|dark"` follows the shared theme API.

`open` is a native-style boolean attribute and property: `open="false"` also opens the element.
Assign `element.open = true/false` or add/remove the attribute; user interaction and group changes reflect back
to both. Wait for `customElements.whenDefined('coral-accordion')` before accessing the property.
`toggle` is a nonbubbling `CustomEvent` on the host with `event.detail[0] = { open: boolean }`.
It fires after a state change, including programmatic changes and group closure, but not for the initial state.
Rapid changes may coalesce, as with native `details`.

Without a nonempty `name`, elements are independent. Equal names within the same host `getRootNode()`
(document or containing shadow root) create an exclusive group, even though each element has its own shadow root.
The newly opened member wins; when multiple initially open elements register, the last registered wins.
Changing `name` or moving a connected element to a different root updates its membership; an open joining member wins.
Removing elements cleans up their membership. Separate documents and containing shadow roots have separate groups.
This is a disclosure pattern, without additional accordion roles or arrow-key navigation.

Expansion uses CSS `::details-content`, `interpolate-size: allow-keywords` and discrete `content-visibility`
transitions when all are supported; other browsers open and close instantly. `prefers-reduced-motion: reduce`
disables motion. Slotted content keeps its own styles; avoid overriding the native visibility behavior through `::part`.

## Popup, timer, bubble and aside

These components are adapted from [vue-b2c-projects_2025](https://github.com/CoralTravelCenter/vue-b2c-projects_2025).
All four accept `theme="inherit|system|light|dark"` and expose internal elements through `::part(...)`.

### Popup and bubble

```html
<coral-bubble id="offer-trigger" label="Открыть предложение">
    <span slot="icon">4%</span>
    <span slot="text">На бронирование отелей</span>
</coral-bubble>
<coral-popup id="offer" label="Предложение для путешествия">
    <img slot="visual" src="offer.webp" alt="Путешествие">
    <h2 slot="headline">Ваше следующее путешествие</h2>
    <p slot="subline">Подберите подходящий тур.</p>
    <a slot="action" href="/top-tours">Выбрать тур</a>
</coral-popup>
<script>
    customElements.whenDefined('coral-popup').then(() => {
        const popup = document.getElementById('offer');
        document.getElementById('offer-trigger').addEventListener('click', () => popup.show());
        popup.addEventListener('show', event => {
            const [{ id }] = event.detail;
            // Call your analytics integration here.
            console.log('Popup shown:', id);
        });
    });
</script>
```

`show()` opens the popup and returns `Promise<void>`; `hide()` starts its closing transition.
Escape, the close button and clicks outside the popup close it.
Page scrolling is disabled with `@fluejs/noscroll` and restored after the closing transition.
The close button emits `close-click` with `event.detail[0] = { id, reason: 'button' }`.
The legacy `ym-metrika` attribute is replaced by the `show` event; the component does not evaluate analytics scripts.

Optional `auto-show="1000"` opens the popup after 1000 ms. An empty attribute means immediately; omission disables auto-show.
`guard-selectors="#cookie-banner, .city-dialog"` waits until matching elements are removed before starting the delay.
Auto-show is marked once per `id` in localStorage under `coral-popup-auto-shown-${id}` before scheduling the opening.

Popup slots: default, `visual`, `erid`, `headline`, `subline`, `benefit` (use `<li>`), `action`, `attention`.
Parts: `popup-body`, `popup-dialog`, `popup-close`, `visual`, `erid`, `popup-content`.
The popup retains its original styles, including styling a native button or link in the `action` slot.

Bubble slots: `icon`, `text`; parts: `base`, `trigger`, `icon`, `text`.
`redirect-to="https://www.coral.ru/"` renders a link opening a new tab; otherwise it renders a button.
Below 994 px the text is visually hidden but remains available to assistive technology. Use `label` for icon-only content.

### Timer

```html
<coral-timer timer="2027-01-01T12:00:00+03:00" theme="light">
    <h2 slot="headline">До окончания предложения</h2>
    <p slot="subline">Выберите путешествие заранее.</p>
    <coral-button slot="link">
        <a href="/top-tours">Забронировать</a>
    </coral-button>
</coral-timer>
```

`timer="2027-01-01"` means the end of that date in the browser's local time zone. Use ISO datetime with an explicit offset for an exact instant.
The countdown recalculates from the current clock every second, reacts to changes of `timer`, and hides when the date is invalid or expired.
Layouts respond to container width. Slots: `headline`, `subline`, `link`.
Parts: `base`, `container`, `content`, `text-block`, `countdown-block`, `item`, `value`, `label`, `separator`, `link`.
Use `coral-button` in the `link` slot. Base body text uses the shared 16 px typography token.

### Aside

```html
<coral-aside theme="light" label="Раннее бронирование">
    <span slot="trigger">Раннее<br>бронирование</span>
    <img slot="visual" src="offer.webp" alt="Путешествие">
    <span slot="erid">Рекламная маркировка</span>
    <h3 slot="headline">Путешествие начинается здесь</h3>
    <p slot="subline">Посмотрите доступные предложения.</p>
    <coral-button slot="action" shape="rounded">
        <a href="/top-tours">Выбрать</a>
    </coral-button>
</coral-aside>
```

The panel is fixed to the left edge of the window. It opens on hover or a native button click (including keyboard activation),
and closes on mouse leave, when focus leaves it, via its close button or Escape. Hidden content is inert.
Parts: `trigger`, `container`, `close`, `visual`, `erid`, `content`, `action`. Only one fixed aside should occupy a given position.
Use `coral-button` in the `action` slot. Buttons inherit the containing component's theme unless explicitly overridden.

## Playground on coral.ru

Use the userscript playground when you want to test components directly on the real `coral.ru/monkey` page with live updates.

1. Run `npm install` once.
2. Start the playground dev server with `npm run dev:monkey`.
3. Vite automatically opens [the userscript installation URL](http://127.0.0.1:5173/__vite-plugin-monkey.install.user.js). Install Corallium Dev in Tampermonkey or Violentmonkey. If the browser does not open automatically, follow that link manually; `http://127.0.0.1:5173/` is not the userscript installation URL.
4. Open `https://www.coral.ru/monkey` or `https://coral.ru/monkey`.
5. Keep the dev server running while editing components to see updates after each save.

The playground injects into the existing `#monkey-app` container on `/monkey` and adds:

- live preview of several Corallium stories
- rendering inside the real page host element used for component testing
- hot updates from the local dev server while the userscript is installed

## Styling via `::part`

Corallium web components expose selected internal nodes through the standard `part` attribute so they can be lightly customized from the outside without forking component internals.

Example:

```css
coral-main-banner::part(wording) {
    max-width: 42rem;
}

coral-pictorial::part(info) {
    padding: 32px;
}

coral-pager::part(dot) {
    width: 12px;
    height: 12px;
}
```

Available parts:

- `coral-button-group`: `base`, `group`
- `coral-collection`: `container`, `base`, `items`, `viewport`, `pager`
- `coral-contact`: `base`, `card`, `content`, `info`
- `coral-contact-list`: `base`, `container`, `list`
- `coral-image`: `base`, `image`, `media`, `overlay`, `geotag-region`, `geotag`
- `coral-intro`: `base`
- `coral-main-banner`: `base`, `banner`, `stack`, `visual`, `geotag-layer`, `geotag`, `landmark`, `info`, `wording`
- `coral-nav-button`: `button`, `control`, `icon`
- `coral-pager`: `container`, `base`, `shift`, `shift-prev`, `shift-next`, `scale`, `discrete-scale`, `continuous-scale`, `dot`, `thumb`
- `coral-pictorial`: `container`, `base`, `card`, `visual`, `textual`, `info`, `actions`
- `coral-slide`: `base`
- `coral-slider`: `container`, `base`, `viewport`, `track`, `slide`, `pager`, `nav`, `nav-prev`, `nav-next`
- `coral-tag`: `base`, `icon`

## Slider

`coral-slider` is a responsive carousel wrapper over Embla Carousel. Use `coral-slide` as a direct child and place any card-like content inside, including `coral-pictorial`.

Example:

```html
<coral-slider slides="1 / 2 / 3 / 4 / 4" gap="24px" nav="on" pager-scale="discrete" loop>
    <coral-slide>
        <coral-pictorial>...</coral-pictorial>
    </coral-slide>
    <coral-slide>
        <coral-pictorial>...</coral-pictorial>
    </coral-slide>
</coral-slider>
```

Supported attributes:

- `slides`: slides per view for `phone / tablet / note / desktop / wide`
- `gap`: CSS gap between slides, for example `24px`
- `loop`: enables infinite loop mode
- `align`: `start`, `center`, `end`
- `nav`: `on` or `off`
- `pager-scale`: `discrete`, `continuous`, `off`

Structure:

- `coral-slider`: carousel viewport, track, navigation and pager
- `coral-slide`: one slide item, usually wrapping a card-like component

Responsive `slides` format:

- values are read in the order `phone / tablet / note / desktop / wide`
- missing trailing values fall back to the last provided one
- example:
  `slides="1 / 2 / 3 / 4 / 4"`

Exposed parts:

- `coral-slide`: `base`
- `coral-slider`: `container`, `base`, `viewport`, `track`, `slide`, `pager`, `nav`, `nav-prev`, `nav-next`

Example `::part(...)` customization:

```css
coral-slider::part(track) {
    align-items: stretch;
}

coral-slider::part(nav) {
    background: #ffffff;
}

coral-slider::part(nav-prev) {
    margin-right: 8px;
}
```
