# Аудит современного CSS в Corallium

Срез на 28 ноября 2026 года. Используйте каталог, чтобы подобрать приём под наблюдаемую проблему, а матрицу — чтобы пройти все зарегистрированные компоненты. Строки матрицы задают сценарии проверки. Фактический результат фиксируется отдельно.

## Браузеры

Цель — три последние стабильные версии Chrome, Edge, Firefox, Safari на macOS и Safari на iOS. При каждом прогоне запишите точные версии. Для совместимости учитывайте самый старый релиз в каждой тройке и проверяйте поддержку конкретного значения или синтаксиса. Статус Baseline показывает доступность функции в браузерах, а поддержку выбранного диапазона определяют версии. [Данные по релизам и функциям][features]

В таблицах минимальные версии указаны в порядке **Chrome / Edge / Firefox / Safari**. Если iOS отличается, это указано отдельно. «В целевом диапазоне» означает поддержку синтаксиса. Для проверки поведения компонента нужен запуск в каждом целевом движке.

## Единицы измерения

| Единицы | Что измеряют и где применять | Что проверить |
| --- | --- | --- |
| `px`, `%`, `em`, `rem` | Точные размеры по токенам, пропорции, размеры относительно шрифта элемента или корня. | Проценты имеют разные основания у разных свойств. Проверьте увеличение текста и корневой размер шрифта у страницы-потребителя. |
| `ch`, `ic` | Ширина символа `0` и ширина идеограммы 水 соответственно. Удобны для ограничения ширины Intro или текстовой колонки Pictorial. | `ch` даёт приблизительную длину строки. Сравните кириллицу, цифры и запасной шрифт. |
| `lh`, `rlh` | Высота строки элемента и корня. Подходят для вертикального ритма и резерва под несколько строк, например `min-block-size: 2lh` у заголовка карточки. | Высота должна оставаться минимальной, чтобы длинный текст мог занять больше строк. [lh][lh] · [rlh][rlh] |
| `cap`, `ex` | Высота прописных букв и высота строчной `x`. Помогают подобрать размер декоративной иконки рядом с текстом в Button или Tag. | Сравните шрифты и размеры кнопок. Размер области нажатия задавайте отдельно. [cap][cap] |
| `fr` | Доля свободного места в Grid. `minmax(0, 1fr)` позволяет треку сжиматься ниже минимальной ширины контента. | Проверьте трек и его детей отдельно. Длинная строка всё ещё может выйти за границы ячейки. |
| `vw`, `vh`, `vi`, `vb`, `vmin`, `vmax` | Размеры окна по физическим и логическим осям. Подходят для раскладки, зависящей от всего окна. | Для высоты мобильной панели сравните с `svh` и `dvh`. [Viewport units][viewport] |
| `svh`, `lvh`, `dvh` и семейства `sv*`, `lv*`, `dv*` | Малый, большой и текущий размер окна с учётом динамических панелей браузера. В Aside используется `100dvh`. | Панели Safari на iOS, смена ориентации и открытие экранной клавиатуры. Клавиатуру проверяйте отдельно. Минимум 108 / 108 / 101 / 15.4. [Viewport variants][viewport-variants] |
| `cqi`, `cqb`, `cqw`, `cqh`, `cqmin`, `cqmax` | Проценты от логических или физических размеров подходящего query container. Promo и Pictorial уже используют `cqi`. | Вложенные контейнеры, обе оси и случай без подходящего контейнера, когда единица берётся от малого viewport. [Container queries][containers] |
| `ms`, `s`, `deg`, `turn`, `dppx` | Длительность, угол и плотность пикселей. Применимы к motion-токенам, повороту иконок, градиентам и выбору изображений. | Reduced motion и плотности 1×/2×. [Типы значений и единицы][units] |

## Каталог приёмов

| Приём | Что даёт и где применять | Поддержка и проверка |
| --- | --- | --- |
| `@container`, `container-type: inline-size`, имя контейнера | Компонент меняет раскладку по выделенному ему месту. Именованный запрос с условием размера помогает выбрать нужную секцию при вложении. В Corallium уже есть [Less-миксины](../src/coral/styling/responsive.less). | 105 / 105 / 110 / 16 для запросов размера. Сравните две ширины контейнера при одном viewport. [Поддержка][size-queries] |
| `clamp()`, `min()`, `max()`, `calc()` | Плавный размер с нижней и верхней границей, например отступ Promo через `clamp()` и `cqi`. | В целевом диапазоне. Измерьте обе границы и промежуточное значение. В Less проверьте скомпилированное выражение. [CSS math][math] |
| `minmax()`, `repeat(auto-fit, …)`, `min-content`, `max-content`, `fit-content()` | Сжимаемые треки и сетки с числом колонок по доступному месту. Кандидат для ContactList и сеток карточек. | В целевом диапазоне. Проверьте длинный контент и узкий контейнер. [Grid][grid] |
| `subgrid` | Вложенные карточки используют общие треки родителя. Подходит для выравнивания одинаковых зон карточек с разным объёмом текста. | 117 / 117 / 71 / 16. Проверьте структуру сетки, слоты и фактическое выравнивание. [Поддержка][subgrid] |
| `inline-size`, `block-size`, `padding-inline`, `inset-inline` | Размеры и отступы вдоль логических осей. Для pill-кнопок можно независимо задать отступ со стороны одиночной иконки. | В целевом диапазоне. Проверьте обе стороны иконки, RTL и прежние токены. [Логические свойства][logical] |
| `aspect-ratio`, `object-fit`, `object-position`, `image-set()` | Резервирование места, кадрирование и подбор фоновой картинки по плотности. Подходят для Image, MainBanner, Pictorial и Slide. | В целевом диапазоне. Проверьте размеры до загрузки изображения и кадр на узкой ширине. [Соотношение сторон][ratio] · [image-set][images] |
| `text-wrap: balance` | Более равномерные строки у короткого заголовка. Уже используется в MainBanner и Timer. | 114 / 114 / 121 / 17.5. Сравните естественный перенос на нескольких текстах. [Поддержка][balance] |
| `text-wrap: pretty`, `overflow-wrap: anywhere`, `hyphens: auto` | `pretty` улучшает перенос абзацев, `anywhere` удерживает внутри колонки длинные адреса и слова, `hyphens` добавляет языковые переносы. | Для `pretty` сохраняйте обычный перенос как базовый вариант. У `hyphens` проверьте `lang` и наличие словаря. [text-wrap][wrap] · [hyphens][hyphens] |
| `:has()`, `:is()`, `:where()` | Реакция на структуру и управление специфичностью. Например, вариант раскладки при наличии иконки в том же дереве. | `:has()` с 105 / 105 / 121 / 15.4. Проверьте специфичность и границу Shadow DOM. [Поддержка][has] |
| `@layer`, CSS custom properties, `@property` | Явный приоритет общих стилей, переопределяемые токены и типизированные переменные для интерполяции. | В целевом диапазоне. Проверьте существующие переопределения потребителя. Для `@property` отдельно подтвердите регистрацию в нужной области. [Слои][layers] · [@property][property] |
| `::part()`, `exportparts`, `::slotted()` | Контролируемая стилизация элементов Shadow DOM и непосредственно назначенного содержимого слота. | В целевом диапазоне. Проверьте публичные имена, вложенные parts и селектор из CSS страницы. [Shadow parts][parts] · [::slotted()][slotted] |
| `color-mix()`, `oklch()` | Оттенки для состояний и поверхностей. Исходный цвет можно брать из существующего токена. | В целевом диапазоне. Проверьте контраст, светлую и тёмную темы, hover и disabled. [color-mix()][mix] · [oklch()][oklch] |
| `scroll-snap`, `scroll-padding-inline`, `scroll-margin-block-start` | Привязка карточек и вкладок, внутренний отступ при прокрутке и зазор якоря под липкой панелью. | В целевом диапазоне. Проверьте тач, трекпад, клавиатуру и оба края. [Scroll snap][snap] |
| `scrollbar-width`, `scrollbar-gutter`, `overscroll-behavior` | Ширина полосы, резервирование места и управление передачей прокрутки родителю. | `scrollbar-width` с 121 / 121 / 64 / 18.2. Для `scrollbar-gutter` проверьте обычные полосы и overlay. Для `overscroll-behavior` проверьте конкретное поведение на границе в Safari и предусмотрите базовый сценарий. [Ширина][scrollbar] · [Gutter][gutter] · [Overscroll][overscroll] |
| `:focus-visible`, `:focus-within`, `hover`, `pointer`, `forced-colors`, `prefers-reduced-motion` | Видимый фокус, состояния для разных способов ввода, режим принудительных цветов и сокращённые движения. | Проверьте на устройстве или в эмуляции нужного режима. У hover-эффектов должны быть доступные клавиатурный и сенсорный сценарии. [Фокус][focus] · [Reduced motion][motion] |
| `env(safe-area-inset-*)` | Отступ от выреза и системного индикатора для краевых панелей. Кандидат для Aside и Bubble. | Проверьте на iOS в обеих ориентациях и с конфигурацией viewport страницы-потребителя. [env()][env] |
| `@starting-style`, `transition-behavior: allow-discrete` | Начальный кадр перехода и переключение дискретных свойств при появлении или скрытии. Tooltip уже содержит `@starting-style`. | `@starting-style` с 117 / 117 / 129 / 17.5. Для дискретного перехода проверьте именно нужное свойство и обе фазы. [Начальный стиль][start] · [Дискретные переходы][discrete] |
| `animation-timeline: scroll()` / `view()` | Декоративный прогресс прокрутки или изменение эффекта при входе в видимую область. | 115 / 115 / 159 / 26. Для более старых окружений, отдельных вариантов синтаксиса и reduced motion задайте читаемое статическое состояние. [Поддержка][scroll-animation] |
| Anchor Positioning, `interpolate-size`, `@container scroll-state(...)` | Позиционирование Tooltip по триггеру, переход к естественной высоте Accordion, оформление краёв скроллера по состоянию. | Экспериментальные кандидаты с базовым поведением. Поддержка различается у движков и отдельных частей синтаксиса. [Anchors][anchor] · [Размеры][interpolate] · [Scroll-state][scroll-state] |

## Матрица компонентов

Список сверяется с [реестром custom elements](../src/coral/lib/components/index.ts). Для каждого сценария оцените текущую реализацию, а затем решите, нужен ли приём из каталога.

| Компонент | Отправная точка или кандидат | Что проверить в Playground |
| --- | --- | --- |
| `coral-feature` | Flex, перенос текста, `cap` | Иконка сохраняет размер, длинная подпись помещается рядом с ней. |
| `coral-benefit` | Существующий запрос контейнера, Grid | Изменение отступов по ширине карточки при одном viewport, включая границу 420 px. |
| `coral-tabs` | Scroll snap, скрытие полосы, фокус | На узком экране активная вкладка видна после тапа, стрелок, Home и End. |
| `coral-tab` | Стили панели в связке с Tabs | Содержимое скрытой панели не получает фокус. После повторного выбора состояние сохраняется. |
| `coral-page-nav` | Sticky, якорный зазор, скрытие полосы | При переходе по якорю заголовок виден под липкой панелью, длинные пункты доступны горизонтальной прокруткой. |
| `coral-button` | Pill, логические отступы, оптический размер иконки | Сравнить короткую подпись без иконки и с иконкой по обе стороны. Проверить фокус и disabled. |
| `coral-button-group` | Flex и перенос, каскад темы | Длинные подписи и смешанные состояния на узкой ширине. |
| `coral-main-banner` | Container queries, aspect ratio, balance | Кадр, переносы заголовка и положение CTA на мобильном и desktop. |
| `coral-image` | Размеры изображения, кадрирование и длинная геометка | Смена пропорций и загрузка изображения без неожиданного сдвига. |
| `coral-intro` | `ch`, `balance`, `clamp()` | Длинный заголовок, абзац и CTA в узкой и широкой колонках. |
| `coral-icon` | `currentColor`, цветовые переменные, `em` / `cap` | Наследование цвета, масштабирование и различимость в обеих темах. |
| `coral-tag` | Inline Flex, логические отступы, перенос | Образцы с иконкой и без неё, длинная подпись в узком контейнере. |
| `coral-contact` | Grid, `overflow-wrap: anywhere` | Длинный email, номер и подпись помещаются, ссылки доступны с клавиатуры. |
| `coral-contact-generic` | Вложенная коллекция и контейнерная раскладка | Доступность крайних карточек и контактов при узкой ширине. |
| `coral-contact-list` | Контейнерные колонки, `subgrid` как кандидат | Смена числа колонок и сопоставимость вертикального выравнивания. |
| `coral-pictorial` | `cqi`, ratio, контейнерные пороги | Четыре сочетания вариантов, длинный текст и видимость кнопок. |
| `coral-nav-button` | Grid, `aspect-ratio`, фокус и `::part()` | Все направления, обе формы, фокус и disabled. |
| `coral-slider` | Внутренний трек, Grid, parts, reduced motion | Смена слайда по стрелке и пагинации, режим с дробным числом слайдов. На 1440 px отдельно измерить выход секции за сетку. |
| `coral-slide` | Внутреннее выравнивание и размеры контента | Длинное содержимое и изображения разных пропорций внутри трека. |
| `coral-pager` | Прогресс через CSS-переменные, фокус | Нулевой, средний и конечный прогресс, активная точка и крайние кнопки. |
| `coral-collection` | Scroll snap и `scrollbar-width: none` | Скрытая полоса при системном режиме «всегда показывать», доступная прокрутка и отключение стрелок на обоих краях. |
| `coral-popup` | Нативный dialog, именованный контейнер, reduced motion | Открытие и закрытие, фокус, длинное содержимое и прокрутка панели. |
| `coral-timer` | `text-wrap: balance`, стабильная ширина цифр | Двухстрочный заголовок и смена цифр без скачка соседних элементов. |
| `coral-bubble` | Фиксация, safe-area, `::part()` | Расположение в углах или шапке, пересечения с CTA и другими плавающими элементами. |
| `coral-aside` | `100dvh`, safe-area, reduced motion | Панель и кнопка закрытия доступны при изменении высоты окна и ориентации. |
| `coral-accordion` | `details/summary`, фокус, reduced motion | Независимые и сгруппированные пункты, длинный вопрос, Enter и Space. |
| `coral-promo` | `clamp()` + `cqi`, запросы контейнера | Замеры на узком и широком контейнерах, длинный промокод и видимость действия копирования. |
| `coral-tooltip` | Popover API, `@starting-style`, позиционирование | Hover, фокус и тап, закрытие по Escape и нажатию снаружи, сторона у края окна. |

## Как проводить аудит

1. Выберите компонент из матрицы и запишите URL, сборку или ревизию и исходный вариант. Для живых примеров используйте [Monkey](https://www.coral.ru/monkey/). Если для Firefox или Safari используется отдельная preview-страница, проверьте, что она загружает ту же ревизию.
2. Снимите исходное поведение. Проверьте 390×844 и 1440×900, а для контейнерной раскладки ещё две ширины при одном viewport. Замерьте `clientWidth` и `scrollWidth` у сетки и у внутреннего скроллера. Для порога проверьте ширину непосредственно до, на и после него.
3. Проверьте применимые состояния. Используйте длинный русский текст, светлую и тёмную темы, клавиатуру, тач, reduced motion и стили со страницы-потребителя. Для Shadow DOM откройте вычисленные стили фактического элемента внутри компонента.
4. Сравните исходный вариант, вариант с приёмом и базовое поведение без него, если предусмотрен fallback. Для условного улучшения `@supports` подтверждает принятие синтаксиса. Отдельно проверьте сам результат в браузере.
5. Запишите версию браузера и результат для каждого сценария. В Chrome mobile фиксируйте эмуляцию. Для проверки Safari на iOS используйте устройство или iPhone Simulator и укажите конфигурацию.

### Карточка проверки

- **Компонент / вариант:** …
- **Проблема / CSS-приём / источник совместимости:** …
- **URL / ревизия / тестовые данные:** …
- **Ожидаемый результат / базовое поведение:** …

| Сценарий | Браузер и версия / устройство | Viewport / контейнер | Фактический результат | Статус |
| --- | --- | --- | --- | --- |
| … | … | … | … | Не запускался |

Статусы: **прошёл**, **не прошёл**, **заблокирован**, **не запускался**. К сбою добавьте шаг воспроизведения, фактическое значение CSS или размеры и ссылку на артефакт, если он есть.

[features]: https://web-platform-dx.github.io/web-features-explorer/
[units]: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_values_and_units
[lh]: https://web-platform-dx.github.io/web-features-explorer/features/lh/
[rlh]: https://web-platform-dx.github.io/web-features-explorer/features/rlh/
[cap]: https://web-platform-dx.github.io/web-features-explorer/features/cap/
[viewport]: https://web-platform-dx.github.io/web-features-explorer/features/viewport-units/
[viewport-variants]: https://web-platform-dx.github.io/web-features-explorer/features/viewport-unit-variants/
[containers]: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries
[size-queries]: https://web-platform-dx.github.io/web-features-explorer/features/container-queries/
[math]: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Values_and_Units/CSS_Value_Functions
[grid]: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout
[subgrid]: https://web-platform-dx.github.io/web-features-explorer/features/subgrid/
[logical]: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values
[ratio]: https://developer.mozilla.org/en-US/docs/Web/CSS/aspect-ratio
[images]: https://developer.mozilla.org/en-US/docs/Web/CSS/image/image-set
[balance]: https://web-platform-dx.github.io/web-features-explorer/features/text-wrap-balance/
[wrap]: https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap
[hyphens]: https://developer.mozilla.org/en-US/docs/Web/CSS/hyphens
[has]: https://developer.mozilla.org/en-US/docs/Web/CSS/:has
[layers]: https://developer.mozilla.org/en-US/docs/Web/CSS/@layer
[property]: https://developer.mozilla.org/en-US/docs/Web/CSS/@property
[parts]: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_shadow_parts
[slotted]: https://developer.mozilla.org/en-US/docs/Web/CSS/::slotted
[mix]: https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color-mix
[oklch]: https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/oklch
[snap]: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_snap
[scrollbar]: https://web-platform-dx.github.io/web-features-explorer/features/scrollbar-width/
[gutter]: https://web-platform-dx.github.io/web-features-explorer/features/scrollbar-gutter/
[overscroll]: https://web-platform-dx.github.io/web-features-explorer/features/overscroll-behavior/
[focus]: https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible
[motion]: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
[env]: https://developer.mozilla.org/en-US/docs/Web/CSS/env
[start]: https://web-platform-dx.github.io/web-features-explorer/features/starting-style/
[discrete]: https://developer.mozilla.org/en-US/docs/Web/CSS/transition-behavior
[scroll-animation]: https://web-platform-dx.github.io/web-features-explorer/features/scroll-driven-animations/
[anchor]: https://web-platform-dx.github.io/web-features-explorer/features/anchor-positioning/
[interpolate]: https://web-platform-dx.github.io/web-features-explorer/features/interpolate-size/
[scroll-state]: https://web-platform-dx.github.io/web-features-explorer/features/container-scroll-state-queries/
