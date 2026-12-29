# Corallium

Библиотека UI-компонентов и служебных CSS-классов для сборки страниц Coral Travel в едином визуальном стиле.

Компоненты доступны как custom elements `coral-*` и используются в обычном HTML. Служебные классы `coral-*` задают типографику, отступы и расположение элементов.

Библиотека построена на Lit 3, TypeScript и Less. Сборку выполняет Vite. Примеры и документация доступны в [Storybook](https://coraltravelcenter.github.io/corallium-lit/).

## Ветки и публикация

Разработку ведём только в `dev`. Здесь же меняем документацию, примеры и настройки Storybook.
Библиотеку выпускаем из `main`. Демонстрационный лендинг доступен только в `dev`
по адресу [локального предпросмотра](http://127.0.0.1:5173/monkey/?view=landing).

1. Создаём временную ветку `release/<версия>` от актуальной `origin/main`.
2. Переносим выбранные коммиты из `dev` в порядке зависимостей через
   `git cherry-pick -x <sha>`. Изменения лендинга оставляем в `dev`.
3. Проверяем `git diff origin/main...HEAD`, затем запускаем `npm ci` и
   `npm run build` в чистой копии релизной ветки.
4. Открываем PR из `release/*` в `main`. Проверка `release-scope` отклоняет
   другие исходные ветки, файлы лендинга и ссылки на них в коде.
   Сливаем PR после успешных проверок.

При первом переносе иконок пропускаем коммиты `e887a1f` и `a8ae031`.
Вместо них берём из проверенной ревизии `dev` только `src/common/icons.ts`,
`tools/import-from-figma.js`, `public/icons/sunlight.svg` и `public/icons/seawaves.svg`.
Так старые пути и страница лендинга не попадут даже в историю релиза.

## Документация компонентов

Установите зависимости командой `npm ci` в Node.js 24. Команда `npm run storybook`
запускает [локальную документацию](http://localhost:6006/). Для проверки статики
выполните `npm run build-storybook`. Результат находится в `storybook-static/`.

В каталоге `stories/` хранятся русские примеры, настройки и описания контрактов.
Список свойств читается из компонентов Lit. Для проверки фотографий и иконок нужен интернет.
Страницы не зависят от стенда `/monkey/`.

### Иконки

В [каталоге Storybook](http://localhost:6006/?path=/story/basics--icons) выберите
категорию и начертание. Поиск работает по всему каталогу, включая карточки, которые
ещё не показаны. Введите «самолёт», `plane` или `transportation-plane-regular`.
Нажмите на нужное начертание, чтобы настроить иконку и скопировать HTML.

```html
<coral-icon icon="transportation-plane-regular"></coral-icon>
<coral-icon icon="ui--sunlight--regular"></coral-icon>
```

В `src/common/icons.ts` новые группы используют одинарные дефисы, прежние UI-имена
сохраняют двойные. Библиотека сначала проверяет переданное имя на CDN, затем пробует
другой разделитель. Атрибут `src` имеет приоритет. Именной символ вписывается в
заданную область целиком, изображение по `src` заполняет её с обрезкой по краям.
Команда `npm run tools:import-icons` обрабатывает только исходный набор UI.

После push в `dev` GitHub Actions проверяет библиотеку и документацию, затем
записывает только статику в ветку `storybook`. В настройках Pages источником
выбран GitHub Actions. Публикуется архив коммита из `storybook`. При ошибке сборки
предыдущая публикация остаётся доступной. Документация может опережать выпуск из `main`.

## Типографика, отступы и Flexbox

Подключите `@coraltravelcenter/corallium/coral/utilities.css`. Уровень HTML-заголовка
задаёт структуру страницы. Каждый класс типографики задаёт гарнитуру Manrope, размер, высоту строки,
насыщенность и нулевой межбуквенный интервал. Число в имени — размер шрифта в пикселях.
`coral-text-base` следует стилю Body, а `coral-text-16` сохраняет фиксированные 16/24.

### Миграция

Прежние имена в таблице удалены без алиасов. Замените их и в классах с префиксами.
Специализированные стили, включая `coral-body-medium` и `coral-body-bold`, сохранены.

| Класс | Размер / высота строки, px | Вес | Прежний класс |
| --- | ---: | ---: | --- |
| `coral-text-base` | 16 / 24 | 400 | `coral-body` |
| `coral-text-8` | 8 / 10 | 400 | `coral-caption` |
| `coral-text-10` | 10 / 12.5 | 400 | `coral-trigger` |
| `coral-text-12` | 12 / 16 | 400 | `coral-compact` |
| `coral-text-14` | 14 / 18 | 400 | `coral-small` |
| `coral-text-16` | 16 / 24 | 400 | — |
| `coral-text-20` | 20 / 28 | 400 | — |
| `coral-text-24` | 24 / 32 | 400 | — |
| `coral-heading-20` | 20 / 28 | 600 | `coral-heading-sm`, `coral-h5` |
| `coral-heading-24` | 24 / 32 | 600 | `coral-heading-md`, `coral-h4` |
| `coral-heading-28` | 28 / 36 | 600 | `coral-heading-lg`, `coral-h3` |
| `coral-heading-32` | 32 / 40 | 600 | `coral-heading-xl`, `coral-h2` |
| `coral-heading-36` | 36 / 44 | 600 | `coral-heading-2xl`, `coral-h1` |
| `coral-display-28` | 28 / 36 | 600 | — |
| `coral-display-32` | 32 / 40 | 600 | `coral-display-s` |
| `coral-display-40` | 40 / 48 | 600 | `coral-display-m` |
| `coral-display-56` | 56 / 64 | 600 | `coral-display-l` |

Именные отступы удалены без алиасов.
У `coral-h6` нет прямой замены. При миграции выбирайте стиль по макету.

Число в классе отступа задаёт пиксели от 0 до 64 с шагом 4.
Например, замените `coral-mb-base` на `coral-mb-16`.

| Свойство | Обозначения |
| --- | --- |
| Внешний отступ | `m`, `mx`, `my`, `mt`, `mb`, `ml`, `mr` |
| Внутренний отступ | `p`, `px`, `py`, `pt`, `pb`, `pl`, `pr` |
| Интервал между элементами | `gap`, `gap-x` между колонками, `gap-y` между рядами |

Для типографики, отступов и flex-утилит доступны префиксы по минимальной ширине окна
`md:` от 768px, `lg:` от 1024px, `xl:` от 1280px и `2xl:` от 1370px.
Без префикса класс действует с нулевой ширины до переопределения. При смене размера текста явно заданные отступы сохраняются.

```html
<section class="coral-py-32 md:coral-py-48 lg:coral-py-64">
    <h2 class="coral-heading-32 lg:coral-heading-36 coral-mb-16">
        Популярные направления
    </h2>
    <p class="coral-text-base lg:coral-text-24 coral-mb-24">Выберите направление для отдыха.</p>
</section>
```

### Flexbox

Добавляйте классы на родительский контейнер. Все три утилиты задают `display: flex`.

| Класс | Действие |
| --- | --- |
| `coral-flex` | Располагает элементы в строку. |
| `coral-flex-col` | Располагает элементы в колонку. |
| `coral-flex-center` | Центрирует элементы по обеим осям и сохраняет выбранное направление. |

Для интервала между соседними элементами используйте `coral-gap-*`.
Вертикальное центрирование заметно, когда в контейнере есть свободное место по высоте.

```html
<!-- В строку -->
<div class="coral-flex coral-gap-16">
    <span>1</span><span>2</span><span>3</span>
</div>

<!-- В колонку -->
<div class="coral-flex-col coral-gap-16">
    <span>1</span><span>2</span><span>3</span>
</div>

<!-- По центру -->
<div class="coral-flex-center coral-gap-16">
    <span>1</span><span>2</span><span>3</span>
</div>

<!-- До 768 px — колонка, от 768 px — строка. Центрирование сохраняется. -->
<div class="coral-flex-col md:coral-flex coral-flex-center coral-gap-16">
    <span>1</span><span>2</span><span>3</span>
</div>
```

В Playground откройте раздел Utilities → Flex и измените ширину окна, чтобы сравнить примеры.

## Разработка на странице Coral

После установки зависимостей через `npm ci` запустите `npm run dev`. Vite откроет
[локальный предпросмотр](http://127.0.0.1:5173/monkey/). Если порт занят, используйте
адрес из терминала. Откройте тот же URL в другом браузере для сравнения.
Расширение браузера и userscript не нужны.

Требуется интернет. Сервер получает HTML [страницы Coral](https://www.coral.ru/monkey/),
удаляет из HTML подключения опубликованного JS Corallium и старых версий
Aside, Popup, Bubble и Timer с b2ccdn.coral.ru, затем подключает локальный
`src/coral/playground.ts`. Компоненты монтируются в `#monkey-app`.
После замены контейнера сайтом возвращается тот же DOM-узел стенда.
Скрипты и стили сайта настоящие, поэтому возможны диалоги сайта и запросы
к внешним сервисам. Прокси `/endpoints/` обращается к Coral без заголовков
Cookie и Authorization. Используйте тестовые данные, избегайте реальных заказов.
При ошибке 502 проверьте доступность Coral и наличие `div#monkey-app`.

Фильтрация действует только в dev на `/monkey/`. Вручную блокировать запросы
в DevTools не требуется. При ошибке повторной регистрации проверьте в Network,
не изменились ли адреса скриптов на CDN.

## Сборка

`npm run build` проверяет типы через `tsc -b` и собирает `corallium.js` и
`corallium.css` в `dist/lib/coral/`. Для сборки без проверки типов используйте
`npm run build-lib-coral`.

Добавляйте импорты модулей с `@customElement` в `src/coral/lib/components/index.ts`.
Для реактивных свойств используйте experimental decorators TypeScript и `accessor`.

Локальный сервер в поставку не входит.
[Матрица контрактов](docs/component-contracts.md) и [чек-лист](docs/testing/checklist.md) описывают API и проверку компонентов.
[Правила для разработчиков и агентов](AGENTS.md) содержат ссылки на документацию Lit.

## Документация Lit

- [Свойства и состояние](https://lit.dev/docs/components/properties/), [декораторы](https://lit.dev/docs/components/decorators/), [жизненный цикл](https://lit.dev/docs/components/lifecycle/)
- [Шаблоны](https://lit.dev/docs/templates/overview/), [Shadow DOM](https://lit.dev/docs/components/shadow-dom/), [стили](https://lit.dev/docs/components/styles/), [события](https://lit.dev/docs/components/events/)
- [Контроллеры](https://lit.dev/docs/composition/controllers/), [контекст](https://lit.dev/docs/data/context/), [тестирование](https://lit.dev/docs/tools/testing/)
