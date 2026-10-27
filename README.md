# Corallium components library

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
