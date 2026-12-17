# Corallium

Библиотека UI-компонентов и служебных CSS-классов для сборки страниц Coral Travel в едином визуальном стиле.

Компоненты доступны как custom elements `coral-*` и используются в обычном HTML. Служебные классы `coral-*` задают типографику и отступы на основе общих дизайн-токенов.

Библиотека построена на Lit 3, TypeScript и Less. Сборку выполняет Vite. Подробная документация и примеры компонентов будут в Storybook.

## Заголовки и отступы

Подключите `@coraltravelcenter/corallium/coral/utilities.css`. Уровень HTML-заголовка
задаёт структуру страницы. Класс определяет размер и высоту строки в пикселях
(Manrope, вес 600).

| Класс | Размер | Высота строки | Прежний класс |
| --- | ---: | ---: | --- |
| `coral-heading-sm` | 20 | 28 | `coral-h5` |
| `coral-heading-md` | 24 | 32 | `coral-h4` |
| `coral-heading-lg` | 28 | 36 | `coral-h3` |
| `coral-heading-xl` | 32 | 40 | `coral-h2` |
| `coral-heading-2xl` | 36 | 44 | `coral-h1` |

Прежние классы заголовков и именные отступы удалены без алиасов.
У `coral-h6` нет прямой замены. При миграции выбирайте стиль по макету.

Число в классе отступа задаёт пиксели от 0 до 64 с шагом 4.
Например, замените `coral-mb-base` на `coral-mb-16`.

| Свойство | Обозначения |
| --- | --- |
| Внешний отступ | `m`, `mx`, `my`, `mt`, `mb`, `ml`, `mr` |
| Внутренний отступ | `p`, `px`, `py`, `pt`, `pb`, `pl`, `pr` |
| Интервал между элементами | `gap`, `gap-x` между колонками, `gap-y` между рядами |

Для заголовков и отступов доступны префиксы по минимальной ширине окна
`md:` от 768px, `lg:` от 1024px, `xl:` от 1280px и `2xl:` от 1370px.
Без префикса класс действует на всех ширинах.

```html
<section class="coral-py-32 md:coral-py-48 lg:coral-py-64">
    <h2 class="coral-heading-lg md:coral-heading-xl coral-mb-16">
        Популярные направления
    </h2>
    <p class="coral-body">Выберите направление для отдыха.</p>
</section>
```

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
