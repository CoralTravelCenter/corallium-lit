# Corallium components library

## Playground on coral.ru

Use the userscript playground when you want to test components directly on the real `coral.ru/monkey` page with live updates.

1. Run `npm install` once.
2. Start the playground dev server with `npm run dev:playground`.
3. Open the local install page shown by Vite and install the dev userscript in Tampermonkey or Violentmonkey.
4. Open `https://www.coral.ru/monkey` or `https://coral.ru/monkey`.
5. Keep the dev server running while editing components to see updates after each save.

The playground injects into the existing `#monkey-app` container on `/monkey` and adds:

- live preview of several Corallium stories
- rendering inside the real page host element used for component testing
- hot updates from the local dev server while the userscript is installed

For a distributable userscript file, run `npm run build:playground`.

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
- `coral-slider`: `container`, `base`, `slider`, `viewport-shell`, `viewport`, `track`, `pager`, `nav-button`, `nav-prev`, `nav-next`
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
- `coral-slider`: `container`, `base`, `slider`, `viewport-shell`, `viewport`, `track`, `pager`, `nav-button`, `nav-prev`, `nav-next`

Example `::part(...)` customization:

```css
coral-slider::part(track) {
    align-items: stretch;
}

coral-slider::part(nav-button) {
    background: #ffffff;
}

coral-slider::part(nav-prev) {
    margin-right: 8px;
}
```
