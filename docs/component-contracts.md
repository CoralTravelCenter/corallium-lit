# Матрица контрактов Corallium

Матрица описывает 27 элементов Lit. См. [реестр](../src/coral/lib/components/index.ts) и [общие типы](../src/common/types.ts).
Статический анализ не заменяет проверку в браузере.

## Обозначения и общие значения

- `T` — объявлен `theme`, по умолчанию `inherit`. Значения: `inherit`, `system`, `light`, `dark`.
- `S` — объявлен `shape`, по умолчанию `pill`. Значения: `pill`, `rounded`.
- `D` — объявлен boolean `disabled`, по умолчанию `false`.
- `*` — обязательное поле по контракту. Это не гарантия runtime-валидации входного HTML.
- `—` — компонент не объявляет соответствующий публичный контракт.
- В таблицах используются HTML-имена атрибутов. Соответствующие JS-свойства имеют camelCase: `pager-scale` → `pagerScale`, `icon-size` → `iconSize`.
- Если default не указан, начальное значение свойства не задано. Отдельно отмечены визуальные fallback из CSS и вычисляемых значений: они не равны default JS-свойства.
- Наборы вариантов из TypeScript не означают, что произвольные строки из HTML нормализуются или отклоняются.

Общие перечисления:

| Контракт | Значения |
| --- | --- |
| ButtonTrait | `vivid`, `pale`, `ghost`, `inline` |
| ResponsiveButtonSize | От 1 до 5 значений ButtonSize через `/`, последнее действует и на следующих порогах |
| ButtonSize | `large`, `medium`, `small` |
| PictorialTrait | `plain`, `vivid` |
| PictorialLayout | `normal`, `alt` |
| PagerScale | `discrete`, `continuous`, `off` |
| CollectionOverflow | `wrap`, `scroll` |
| CollectionItemsLayout | `normal`, `alt`, `alternate` |
| Порядок адаптивных значений | `phone / tablet / note / desktop / wide` |
| Ширина окна, px | `0 / 768 / 1024 / 1280 / 1370` |
| Ширина контейнера, px | `0 / 608 / 864 / 1104 / 1368` |

Размеры кнопок и префиксы служебных классов зависят от ширины окна. Для `layout` слайдера и коллекции и выбора изображения в баннере и карточке используется ширина контейнера компонента. Порог `compact` остаётся отдельным и равен 396 px.

## 1. Атрибуты и значения по умолчанию

| Компонент / исходник | Общие | Собственные атрибуты и defaults |
| --- | --- | --- |
| [coral-button](../src/coral/lib/components/button.ts) | T, D | `shape: ButtonShape` (варианты S, без JS-default), `trait: ButtonTrait`, `size: ResponsiveButtonSize`, `icon-prefix: string`, `icon-suffix: string`, `primary: boolean = false`. В CSS при отсутствии атрибутов: `trait=vivid`, `size=large`; высоты large/medium/small — 48/40/32 px. |
| [coral-button-group](../src/coral/lib/components/button-group.ts) | T, S | `trait: ButtonTrait`, `primary-trait: ButtonTrait`, `size: ResponsiveButtonSize`. Значения передаются дочерним кнопкам изменением атрибутов; см. ограничения ниже. |
| [coral-main-banner](../src/coral/lib/components/main-banner.ts) | T | — |
| [coral-image](../src/coral/lib/components/CoralImage/CoralImage.ts) | — | `src*: string`, `alt: string = ''`, `geotag: string`, `geotag-place: string`, `features-place: string` (по умолчанию `start start`). На внутреннем img задан `loading=lazy`; дополнительные attrs передаются в img за исключением `slot`, `part`, `exportparts`. |
| [coral-intro](../src/coral/lib/components/intro.ts) | T | — |
| [coral-icon](../src/coral/lib/components/CoralIcon/CoralIcon.ts) | T, S | `icon: string`, `src: string` (путь или URL SVG). Непустой `src` имеет приоритет. При пустом или удалённом `src` используется `icon` с CDN. Для имён из трёх частей сначала загружается указанное имя. При ошибке меняются разделители `--` на `-` или наоборот. Успешный адрес запоминается для запрошенного имени до перезагрузки страницы. Это также действует для иконок кнопок и геометки баннера. Явный `src` используется без подстановки. Размеры и цвета — `icon-size: string`, `symbol-size: string`, `back-color: string`, `fore-color: string`. Цветовые fallback зависят от темы. Резервные размеры в CSS — 56/24 px. |
| [coral-tag](../src/coral/lib/components/tag.ts) | T | `icon: string`. Фон и текст используют тематические токены; внутренняя иконка получает вычисленную тему и `currentColor`. |
| [coral-contact](../src/coral/lib/components/contact.ts) | T | — |
| [coral-contact-generic](../src/coral/lib/components/contact-generic.ts) | T | —. Готовый блок контактов с внутренней collection, а не настраиваемая слотами оболочка. |
| [coral-contact-list](../src/coral/lib/components/contact-list.ts) | T | — |
| [coral-pictorial](../src/coral/lib/components/CoralPictorial/CoralPictorial.ts) | T | `trait: PictorialTrait`, `layout: PictorialLayout`, `info-fraction: string`, `auto-height` (`autoHeight: boolean = false`). В горизонтальном `plain` минимальная высота рассчитана по ширине изображения в пропорции 16:9. Начиная с контейнерного брейкпоинта `note`, `auto-height` снимает ограничение минимальной высоты у `plain` и `vivid`. Высоту определяет содержимое. В более узких контейнерах атрибут не влияет на компоновку, у `plain` сохраняется 16:9. Computed fallback: `plain`, `normal`; доля info — `1/2` для plain, `.382` для vivid. Числа и дроби разбирает `compute`. |
| [coral-nav-button](../src/coral/lib/components/nav-button.ts) | T, S, D | `preset: left/right/up/down`, `icon: string`, `label: string`. Непустой `icon` приоритетнее preset; `label` приоритетнее подписи preset, затем fallback «Навигация». |
| [coral-slider](../src/coral/lib/components/slider.ts) | T | `layout: string = '1 / 2 / 3 / 4 / 4'`, `gap: string = '24px'`, `loop: boolean = false`, `align: start/center/end = start`, `nav: on/off = on`, `pager-scale: PagerScale = discrete`, `prev-button: string`, `next-button: string` — CSS-селекторы внешних coral-nav-button, см. ниже. |
| [coral-slide](../src/coral/lib/components/slide.ts) | — | — |
| [coral-pager](../src/coral/lib/components/pager.ts) | T | `scale: PagerScale = discrete`, `shifters: on/off = on`. Состояние задаётся JS-свойствами, см. раздел 3. |
| [coral-collection](../src/coral/lib/components/collection.ts) | T | `layout: string`, `overflow: CollectionOverflow = wrap`, `items-trait: string`, `items-layout: CollectionItemsLayout`, `pager-scale: PagerScale = discrete`. Fallback layout: `'1 strict / 2 auto / 3 auto / 4 auto / 4 auto'`. |
| [coral-popup](../src/coral/lib/components/popup.ts) | T | `id*: string`, `auto-show: string`, `session-timeout: string = '1800000'` (мс без активности), `guard-selectors: string`, `label: string`, `variant: default \| text = default`. Фон диалога, текст, кнопка закрытия и нативный action используют тематические токены. |
| [coral-timer](../src/coral/lib/components/timer.ts) | T | `timer*: string`. Дата `YYYY-MM-DD` означает конец указанного дня в локальной зоне браузера; остальные строки разбираются `Date.parse`. Некорректный или истёкший срок скрывает содержимое. |
| [coral-bubble](../src/coral/lib/components/bubble.ts) | T | `redirect-to: string`, `label: string`, `teleport-to: string` (CSS-селектор). Непустой redirect-to создаёт ссылку с `target=_blank` и `rel="noopener noreferrer"`; иначе создаётся button. Teleport перемещает сам host в конец первого совпадения в DOM документа; MutationObserver отслеживает появление и замену цели, изменения её атрибутов. Нет цели, селектор некорректен, указывает на сам bubble/его потомка или атрибут снят — возврат на исходное место. При удалении исходного владельца перемещённый bubble удаляется; явное удаление bubble не отменяется observer. |
| [coral-accordion](../src/coral/lib/components/CoralAccordion/CoralAccordion.ts) | T | `open: boolean = false`, `faq: boolean = false` (включает разметку FAQPage), `name: string`, `mode: multi/single = multi`. В режиме `single` у пунктов с одинаковым непустым `name` в одном корне DOM может быть открыт только один пункт. В режиме `multi` пункты независимы. Наличие булевого атрибута включает его даже при значении `"false"`. |
| [coral-aside](../src/coral/lib/components/aside.ts) | T | `label: string = 'Предложение'`. |
| [coral-feature](../src/coral/lib/components/CoralFeature/CoralFeature.ts) | T | `variant: default/plain = default`. Вариант `plain` занимает отдельную строку без фона, скругления и внутренних отступов. Цвет текста наследуется. |
| [coral-benefit](../src/coral/lib/components/CoralBenefit/CoralBenefit.ts) | T | `variant: light/accent/white = light`, `layout: default/header = default`. Вариант `white` использует акцентный заголовок. Необязательная иконка справа в `default`, перед заголовком над описанием в `header`. Без иконки заголовок занимает всю строку. |
| [coral-tabs](../src/coral/lib/components/tabs.ts) | T | `label: string = Вкладки` |
| [coral-tab](../src/coral/lib/components/tab.ts) | — | — |
| [coral-page-nav](../src/coral/lib/components/page-nav.ts) | T | `label: string = Разделы страницы` |
| [coral-tooltip](../src/coral/lib/components/CoralTooltip/CoralTooltip.ts) | — | Строки `label`, `placement = bottom-end`, `panel-label`, `copy-value`, `copy-label = Скопировать` |

## 2. Слоты и реально объявленные parts

В parts перечислены токены из текущего шаблона, включая динамический `active-dot`. Наличие токена не гарантирует, что узел существует во всех состояниях или что любое CSS-свойство даст видимый результат.

| Компонент | Публичный контент / слоты | Parts |
| --- | --- | --- |
| coral-button | `default`: нативный `button` или `a`; для синхронизации состояния выбирается первый подходящий assigned element | Внутренних targets нет. Скрипт добавляет `action` на slotted-элемент в Light DOM; это не делает его доступным через `coral-button::part(action)`. |
| coral-button-group | `default`: кнопки | `base`, `group` |
| coral-main-banner | `visual-<breakpoint>-<theme>`, `preface`, `line`, `subline`, `actions`, `geotag` | `root`, `base`, `stack`, `visual`, `geotag`, `landmark`, `info`, `wording`, `actions` |
| coral-image | `features` — колонка из `coral-feature` с интервалом 8 px. При совместном использовании с `geotag` задавайте разные позиции. | `root`, `base`, `image`, `geotag`, `geotag-label` |
| coral-intro | `heading`, `body`, `actions` | `root`, `base`, `heading`, `body`, `actions` |
| coral-icon | — | —. Отрисовка на host и псевдоэлементе, служебные SVG-фильтры. |
| coral-tag | `default` | `base`, `icon` |
| coral-contact | `icon`, `action-link`, `details`, `action-button` | `base`, `card`, `content`, `info` |
| coral-contact-generic | — | — |
| coral-contact-list | `heading`, `default` | `base`, `container`, `list` |
| coral-pictorial | `visual-<breakpoint>`, `heading`, `body`, `cta`, `actions` | `container`, `base`, `card`, `visual`, `textual`, `info`, `actions` |
| coral-nav-button | — | `button`, `icon` |
| coral-slider | Прямые дочерние `coral-slide`; реализация назначает служебные имена слотов | `container`, `base`, `viewport`, `track`, `slide`, `nav`, `nav-prev`, `nav-next`, `pager` |
| coral-slide | `default` | `base` |
| coral-pager | — | `container`, `pager`, `base`, `shift`, `shift-prev`, `shift-next`, `scale`, `discrete-scale`, `continuous-scale`, `track`, `dot`, `active-dot`, `thumb` |
| coral-collection | `heading`, `default`: элементы коллекции | `container`, `root`, `base`, `heading`, `items`, `pager` |
| coral-popup | `default`, `visual`, `erid`, `headline`, `subline`, `benefit`, `action`, `attention` | `popup-body`, `popup-dialog`, `popup-close`, `visual`, `erid`, `popup-content` |
| coral-timer | `headline`, `subline`, `link` | `container`, `base`, `content`, `text-block`, `countdown-block`, `separator`, `item`, `value`, `label`, `link` |
| coral-bubble | `icon`, `text` | `base`, `trigger`, `icon`, `text` |
| coral-aside | `trigger` (fallback «Предложение»), `visual`, `erid`, `headline`, `subline`, `action` | `trigger`, `container`, `close`, `visual`, `erid`, `content`, `action` |
| coral-accordion | `summary`, `icon`, `default` | `base`, `summary`, `icon`, `content` |
| coral-feature | `icon`, `default` | `base`, `icon`, `text` |
| coral-benefit | `headline`, `icon`, `default` | `base`, `content`, `headline`, `text`, `icon` |
| coral-tabs | `tabs` для прямых coral-button, `default` для прямых coral-tab без имени слота | `base`, `tablist`, `panel` (общая обёртка) |
| coral-tab | `default` | — |
| coral-page-nav | `default` для прямых coral-button с дочерним `a[href^="#"]` | — |
| coral-tooltip | `trigger`, `default` | `trigger`, `panel`, `content`, `body` |

Особенности доступа:

- Part на host вложенного custom element открывает сам host. Для внутренних элементов slider, collection и pager добавлен явный `exportparts` (таблица ниже). Например, `coral-slider::part(nav)` сохраняет прежнее назначение host, а `coral-slider::part(nav-button)` открывает нативные кнопки.
- Part на `slot` открывает узел slot, а не произвольные элементы переданного контента. Для Light DOM применяются обычные внешние селекторы; внутри компонента используется `::slotted`.
- Для main-banner и pictorial поиск visual идёт от текущего breakpoint к более широким. У main-banner дополнительно требуется совпадение темы. Если подходящего слота нет, имя получается с `undefined`; общего fallback на другую тему или произвольное изображение нет.
- У slider имена динамических слотов являются деталью реализации; пользователь передаёт прямые `coral-slide`.

### Экспорт вложенных parts

| Компонент | Экспортируемые имена | Целевой узел |
| --- | --- | --- |
| coral-pager | `shift-button`, `shift-prev-button`, `shift-next-button` | Нативные button вложенных nav-button: обе кнопки, предыдущая, следующая. |
| coral-slider | `nav-button`, `nav-prev-button`, `nav-next-button` | Нативные button основной навигации. |
| coral-slider и coral-collection | `pager-base`, `pager-scale`, `pager-discrete-scale`, `pager-continuous-scale`, `pager-track`, `pager-dot`, `pager-active-dot`, `pager-thumb` | Соответствующие base/scale/discrete-scale/continuous-scale/track/dot/active-dot/thumb внутреннего pager. |
| coral-collection | `pager-shift-button`, `pager-shift-prev-button`, `pager-shift-next-button` | Нативные button пагинации, экспорт через два вложенных Shadow DOM. |

Существующие `root`, `pager`, `nav`, `nav-prev`, `nav-next` сохранены. `base` добавлен как alias корневого узла у main-banner, image, intro, collection и pager; alias не меняет display и геометрию узла. В частности, base у image с display: contents не создаёт самостоятельную видимую поверхность.

Nav-button явно сохраняет имя `button` вместе с внешними part-токенами при передаче attrs на внутреннюю кнопку; внешние имена больше не затирают button. Структура DOM и передача остальных attrs сохранены.

Примеры внешнего CSS:

```css
coral-slider::part(nav-prev-button) { border-radius: 8px; }
coral-slider::part(pager-active-dot) { outline: 2px solid #b45309; }
coral-collection::part(pager-shift-next-button) { border-radius: 8px; }
```

Экспортируемые узлы условны: nav зависит от nav и адаптивных стилей, pager — от наличия прокрутки, dot/thumb — от режима шкалы. `active-dot` меняется вместе с состоянием pager. Правила, меняющие ширину/позицию track, viewport и slide, могут нарушить раскладку и расчёты прокрутки; наличие part не отменяет этого ограничения.

Popup `variant="text"` заменяет крестик на базовую `coral-button size="small" trait="pale"` с текстом «Закрыть» над правым краем диалога с зазором 16px. Верхний внешний padding: `calc(var(--popup-padding) + 2rem)`. Без variant или при `variant="default"` остаётся крестик. Обе кнопки используют part `popup-close` и прежний обработчик close-click.

Popup принимает готовый список целиком в слот `benefit`: `<ul slot="benefit"><li>...</li></ul>`. Внутреннего ul нет; если слот не заполнен, пустой список не создаётся. Прежние отдельные `<li slot="benefit">` необходимо перенести внутрь `<ul slot="benefit">`. Переданный ul получает flex-колонку, gap 10px и нулевые margin/padding; содержимым li управляет вызывающая сторона. Крестик Popup использует hover NavButton: цвет и рамка #66d1ff с переходом .16s ease; отдельного active-состояния нет.

## 3. JS-состояние, события и методы

Внешняя навигация Slider:

```html
<coral-nav-button id="offers-prev" preset="left"></coral-nav-button>
<coral-nav-button id="offers-next" preset="right"></coral-nav-button>
<coral-slider prev-button="#offers-prev" next-button="#offers-next" nav="off">
    <!-- coral-slide -->
</coral-slider>
```

Кнопки могут находиться в любом месте DOM документа. Для каждого селектора используется первое совпадение, если это `coral-nav-button`; чужие Shadow DOM не просматриваются. Селекторы должны указывать на разные кнопки и не разделять кнопки между слайдерами. Некорректный селектор или отсутствие цели безопасно оставляет соответствующее направление без внешней кнопки; если оба селектора указывают на один элемент, обе привязки отключены. MutationObserver отслеживает появление, замену кнопок и изменение атрибутов. Slider управляет `disabled` по доступности прокрутки, включая свайп, loop и обновление слайдов. При смене/снятии селектора, удалении кнопки или размонтировании слайдера обработчик снимается и исходный атрибут `disabled` восстанавливается. `nav="off"` скрывает только внутренние кнопки.

| Компонент | Контракт |
| --- | --- |
| coral-pager | JS-свойство `itemsState: number[] = []`: доли видимости элементов; значение `>= .5` считается активным. `scrollState: { visibleFraction: number; shiftFraction: number } = { visibleFraction: 0, shiftFraction: 0 }`: ширина и смещение continuous thumb как доли. |
| coral-pager | Событие `step`: `event.detail[0]` равно `prev` или `next`. Событие `select`: `event.detail[0]` — индекс с нуля. Компонент эмитит запросы, но сам не обновляет входные состояния. |
| coral-popup | Методы `show(): Promise<void>`, `hide(): void`. `show` выставляет mounted, ждёт `updateComplete`, затем делает popup видимым и эмитит событие; Promise не означает завершение CSS-анимации. `hide` запускает закрытие, удаление разметки и разблокировка прокрутки происходят после перехода. |
| coral-popup | Событие `show`: `event.detail[0] = { id }`. Событие `close-click`: `event.detail[0] = { id, reason: 'button' }`, только при нажатии штатной кнопки закрытия. Escape и фон вызывают hide без close-click. |
| coral-slider | `next()`, `prev()`, `select(index)` — индекс snap с нуля; неверный индекс игнорируется. При обновлении слайдов, breakpoint или options сохраняется выбранный элемент, если он доступен в новой раскладке; после удаления выбирается ближайший допустимый прежний индекс snap. `change`: `event.detail[0] = { index }`, только при реальном изменении итогового индекса, без начального события. |
| coral-accordion | `toggle`: `event.detail[0] = { open: boolean }`, после изменения, без начального события; быстрые переключения могут объединяться нативным details. JS open, атрибут и внутренний details синхронизируются. |
| coral-tabs | `select(index)` — индекс с нуля; неверный индекс игнорируется. Собственное событие change не объявлено. |

`itemsState` и `scrollState` передаются как JS-массив и объект, а не JSON-строками в HTML-атрибутах. Внутренние события pager в slider/collection обслуживают их реализацию; они не объявлены отдельным публичным контрактом этих контейнеров. Флаги `bubbles/composed/cancelable` не заданы явно в компонентах и в этой матрице не утверждаются как стабильное обещание.

Popup auto-show:

- Атрибут отсутствует — автоматического открытия нет; пустая строка — открытие без задержки; конечное неотрицательное число — задержка в миллисекундах. Некорректная задержка отключает автопоказ.
- `guard-selectors` разбирается как список CSS-селекторов через запятую. Открытие планируется после исчезновения соответствующих элементов.
- `session-timeout` задаёт период без активности до следующего визита; default — 1800000 мс (30 минут). Пустое, некорректное, нулевое или отрицательное значение использует default. На сайте у всех popup должно быть одинаковое значение.
- Общая сессия всех вкладок одного origin хранится в localStorage по ключу `coral-popup-session-v1`: id визита, время последней активности и список показанных id popup. Бессрочные legacy-ключи `coral-popup-auto-shown-${id}` не используются и не удаляются.
- Активность: pointerdown, keydown, scroll в видимой вкладке, её появление и получение фокуса. Отслеживание действует на страницах, где подключён popup с auto-show. Частые события объединяются с точностью до 1 секунды (для коротких timeout — до половины timeout). Следующая активность после перерыва создаёт новый визит; само течение времени не открывает popup.
- Каждый id автоматически показывается один раз за визит. Web Locks сериализует проверку и запись между вкладками; storage-событие отменяет ожидающий автопоказ после показа в другой вкладке. Без доступных localStorage или Web Locks автопоказ не выполняется, ручное открытие доступно.
- Отметка записывается после after-enter: диалог смонтирован, видим, анимация завершена, вкладка видима. Скрытый или inert-контейнер и pointer-events:none не засчитываются. Закрытие, уход в фон и размонтирование до этого момента не засчитывают показ. Задержка и ожидание guards не засчитываются.
- Фоновая вкладка не открывает popup автоматически; при возвращении сессия проверяется заново. Изменение id, auto-show или session-timeout отменяет старое ожидание и перенастраивает автопоказ.
- Наблюдение в Chrome 159. Если переключиться на другую вкладку во время анимации открытия, до `after-enter`, показ не засчитывается. В проверенном сценарии при первом возвращении диалог закрылся. Автопоказ повторился только после следующего ухода с вкладки и возвращения на неё.
- Ручной `show()` обходит guards, задержку и отметку сессии, отменяет ожидающий автопоказ; сам ручной показ не записывается как автопоказ.
- Пока идёт ожидание, popup повторно проверяет селекторы в DOM документа при добавлении или удалении узлов и при изменении атрибутов, включая `class`. Скрытый через CSS элемент по-прежнему учитывается, если он соответствует селектору. После начала задержки повторное появление такого элемента не отменяет запланированный показ. Некорректный селектор отменяет эту попытку автопоказа. Изменение guard-selectors само по себе не перезапускает ожидание.


### FAQ и JSON-LD в coral-accordion

```html
<coral-accordion faq mode="single" name="playground-travel-faq">
    <span slot="summary">Можно ли изменить бронирование?</span>
    <p>Условия изменения зависят от выбранного тарифа.</p>
</coral-accordion>
```

Укажите `faq` на каждом пункте, который должен попасть в разметку. Свойство `element.faq` отражается в атрибуте. Чтобы исключить пункт, удалите атрибут или присвойте `element.faq = false`.

В браузере Corallium создаёт в `<head>` один собственный `<script type="application/ld+json">` с типом `FAQPage` на документ. В `mainEntity` входят все отмеченные пункты независимо от `name`, `mode` и `open`, включая закрытые ответы.

- `Question.name` содержит текст слота `summary`, а `Question.acceptedAnswer.text` — текст основного слота. Тип ответа — `Answer`.
- HTML-теги, слот `icon`, скрытые атрибутом `hidden` элементы и вложенные аккордеоны исключаются. Пробельные символы нормализуются. Пункты без вопроса или ответа пропускаются.
- При изменении содержимого, переключении `faq`, добавлении и удалении пунктов разметка обновляется асинхронно. Когда полных пар больше нет, Corallium удаляет свой скрипт. Существующие JSON-LD страницы остаются без изменений.

### Зависимости при регистрации и использовании

- Slider использует Embla, slide, nav-button и pager. Collection использует pager. Pager создаёт nav-button, а nav-button и tag используют icon. Image выводит геометку через tag.
- Contact-generic собирает collection, contact, icon и button. Popup в варианте text использует button. Button-group управляет ближайшими кнопками. Collection и pictorial назначают атрибуты содержимому слотов.
- Tabs сопоставляет кнопки и панели по порядку, page-nav обновляет aria-current на ссылке раздела. Tab самостоятельно выбором не управляет.
- Tooltip использует нативный popover. В слот по умолчанию можно передать текст или отдельный `span` для каждой строки. Контейнер `::part(body)` задаёт сетку в одну колонку без зазора. Кнопка копирования при наличии `copy-value` находится справа от сетки, по центру высоты содержимого.
- Feature и benefit определяют наличие элементов именованных слотов по slotchange. Main-banner и button используют SVG-фильтр. Для прочих элементов состав потребительской разметки указан в таблице слотов.

## 4. Тема и приоритеты: текущее поведение

1. При `inherit` элемент наследует тему ближайшего родителя `ThemedElement`. Если родителя нет или наследование от него отключено, элемент читает `html[data-page-theme="light|dark"]`. При отсутствии или неизвестном значении атрибута используется класс `html.dark`, затем light.
2. `system` использует системное предпочтение тёмной темы; `light` и `dark` задают явную тему. Изменения источников учитываются реактивно.
3. `ThemedElement` уведомляет потомков об изменении темы. Гарантии для всех сочетаний slotted-контента, вложенных custom elements и повторного подключения требуют отдельных browser-проверок.
4. Произвольный тёмный фон контейнера не является источником темы. `data-page-theme` на html имеет приоритет над классом dark; значения на других DOM-контейнерах не учитываются.
5. Image, slide, tab и tooltip не объявляют собственного theme-контракта. Это не означает, что их вложенный контент не может иметь свою тему. У image оформление геометки принадлежит внутреннему tag.
6. Ближайшая группа заменяет собственный `trait` обычной кнопки значением `trait` группы, а кнопки с `primary` — значением `primary-trait`. Если соответствующее значение отсутствует или пустое, группа снимает атрибут `trait` и применяется `vivid`. При выходе из группы унаследованное оформление снимается. Явные `shape` и `size` кнопки приоритетнее групповых. После удаления явного значения наследование возобновляется. Вложенные группы управляют своими кнопками самостоятельно.
7. Collection задаёт items-trait/items-layout только как defaults отсутствующих атрибутов default-элементов. Явные значения приоритетнее; внешняя мутация передаёт управление потребителю. Снятие настройки удаляет только принадлежащие collection defaults. Pictorial аналогично задаёт default geotag-place первому элементу visual-слота.
8. У button defaults trait/size находятся в CSS по host-атрибутам. Их нельзя автоматически приравнивать к значения по умолчанию для свойств или считать эквивалентными при установке через JS-свойства без browser-проверки.

## 5. Проверка компонентов

Для проверки поведения и оформления используйте [чек-лист](testing/checklist.md).

### Размещение Popup и Aside

Элемент `coral-popup` остаётся у исходного родителя в DOM. При открытии компонент вызывает `showModal()` у внутреннего `<dialog>`. Браузер помещает диалог в верхний слой (top layer). Найти `coral-popup` через исходный контейнер можно и во время показа.

Элемент `coral-aside` остаётся у исходного родителя. Внутренний контейнер с `popover="manual"` выводит кнопку и панель в верхний слой. При `display: none` у родителя кнопка скрывается, открытая панель закрывается и прокрутка страницы разблокируется. Когда родитель снова виден, панель остаётся закрытой.

Штатный сценарий — один `coral-aside` на странице. При регистрации элемента библиотека добавляет в `document.head` глобальное правило. Оно работает и при подключении только JS через загрузчик.

```css
body:has(.ant-modal-root > .ant-modal-mask:not(.ant-modal-mask-hidden)) coral-aside {
    display: none;
}
```

Пока есть хотя бы одна такая подложка Ant Design, кнопка Aside скрыта. Открытая панель закрывается и снимает свою блокировку прокрутки. После удаления последней подложки или добавления ей класса `ant-modal-mask-hidden` кнопка возвращается, панель остаётся закрытой.

Правило требует поддержки `:has()` и действует в DOM документа. Оно не отслеживает вычисленную видимость подложки. Для модалок с другой разметкой вне верхнего слоя страница должна самостоятельно скрывать контейнер Aside на время показа.

При `theme="inherit"` оба компонента используют тему страницы независимо от своего положения в DOM.

### Режимы и фокус CoralAside

Режим зависит от ширины окна браузера. Порог задаёт `layoutBreakpoints.note` в [настройках адаптивности](../src/common/layout-breakpoints.json).

| Ширина окна | Панель | Прокрутка страницы |
| --- | --- | --- |
| Менее 1024 px | Модальный `<dialog>`, открываемый через `showModal()` | Заблокирована, пока диалог открыт |
| От 1024 px включительно | Немодальная панель `<aside>` | Доступна |

При смене режима в любую сторону открытая панель остаётся открытой, закрытая — закрытой. Если фокус был на кнопке закрытия, он переходит на соответствующую кнопку новой панели. Если фокус был на элементе в слоте, например на ссылке в `action`, компонент возвращает его на тот же элемент, пока тот остаётся в документе и доступен для фокусировки.

При закрытии кнопкой или клавишей Escape фокус возвращается на кнопку открытия. В модальном режиме так же работает нажатие на фон за пределами диалога. В немодальном режиме при переходе фокуса за пределы компонента панель закрывается, а фокус остаётся на выбранном элементе.
