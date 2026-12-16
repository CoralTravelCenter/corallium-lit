# Corallium

Библиотека UI-компонентов и служебных CSS-классов для сборки страниц Coral Travel в едином визуальном стиле.

Компоненты доступны как custom elements `coral-*` и используются в обычном HTML. Служебные классы `coral-*` задают типографику и отступы на основе общих дизайн-токенов.

Библиотека построена на Lit 3, TypeScript и Less. Сборку выполняет Vite. Подробная документация и примеры компонентов будут в Storybook.

## Разработка на странице Coral

После установки зависимостей через `npm ci` запустите `npm run dev`. Vite откроет
[локальный предпросмотр](http://127.0.0.1:5173/monkey/). Если порт занят, используйте
адрес из терминала. Откройте тот же URL в другом браузере для сравнения.
Расширение браузера и userscript не нужны.

Требуется интернет. Сервер получает HTML [страницы Coral](https://www.coral.ru/monkey/),
удаляет подключение опубликованного JS Corallium и подключает локальный
`src/coral/playground.ts`. Компоненты монтируются в `#monkey-app`.
После замены контейнера сайтом возвращается тот же DOM-узел стенда.
Скрипты и стили сайта настоящие, поэтому возможны диалоги сайта и запросы
к внешним сервисам. Прокси `/endpoints/` обращается к Coral без заголовков
Cookie и Authorization. Используйте тестовые данные, избегайте реальных заказов.
При ошибке 502 проверьте доступность Coral и наличие `div#monkey-app`.

На странице `/monkey/` работает только Lit. Если Chrome сообщает о повторной
регистрации тега, проверьте в Network старые скрипты Coral для Aside, Popup,
Bubble и Timer.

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
