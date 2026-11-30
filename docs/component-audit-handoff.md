# Продолжение аудита компонентов Corallium

Пройдено 15 из 28 зарегистрированных компонентов. Следующий — **`coral-pictorial`**. Результаты первых 15 входят в [коммит `02e47a2`](https://github.com/CoralTravelCenter/corallium/commit/02e47a2) в ветке `origin/refactor/vue-web-components`. Статус «пройдено» означает, что аудит и согласованные на тот момент правки выполнены. Отложенные вопросы перечислены ниже.

## Как продолжить

1. Проверь рабочее дерево через `git status --short --branch` и сверь очередность с [реестром custom elements](../src/coral/lib/components/index.ts). Для навигации используй имеющийся граф Graphify в режиме чтения. CLI-запрос ранее менял отслеживаемый `graphify-out/cache/last_query_stamp`.
2. Бери **один компонент за раз**. Сверяй исходники с [контрактами компонентов](component-contracts.md), [метаданными Web Types](../src/coral/web-types.json), [Playground](../src/coral/playground.html) и [матрицей CSS-аудита](modern-css-audit.md#матрица-компонентов). Для `coral-pictorial` начни с его [шаблона](../src/coral/lib/components/CoralPictorial/CoralPictorial.ce.vue).
3. В отчёте опиши публичный контракт и бизнес-логику, возможности оптимизации, использование Web Components и результат сверки с CSS-аудитом. Помечай, что видно по коду, а что воспроизведено в браузере. Предложи конкретные файлы, изменения и сценарии проверки.
4. Получи согласование плана и зарегистрируй пути через `scope_guard.py` по [инструкциям проекта](../.codex/README.md). Затем правь только согласованные файлы. Рендер смотри по согласованию, при UI-изменениях — на **390×844** и **1440×900**, с проверкой ключевых состояний. Указывай браузер и непроверенные сценарии. Для commit и push нужно отдельное разрешение.

## Очередь

| Статус | Компоненты в порядке реестра |
| --- | --- |
| Пройдены (1–15) | `coral-feature`, `coral-benefit`, `coral-tabs`, `coral-tab`, `coral-page-nav`, `coral-button`, `coral-button-group`, `coral-main-banner`, `coral-image`, `coral-intro`, `coral-icon`, `coral-tag`, `coral-contact`, `coral-contact-generic`, `coral-contact-list` |
| Остались (16–28) | **`coral-pictorial`**, `coral-nav-button`, `coral-slider`, `coral-slide`, `coral-pager`, `coral-collection`, `coral-popup`, `coral-timer`, `coral-bubble`, `coral-aside`, `coral-accordion`, `coral-promo`, `coral-tooltip` |

## Отложенные вопросы

- **`coral-contact-list`**. Если список присутствует в HTML до регистрации компонентов, его заголовок реагирует на смену темы, а карточки остаются светлыми. Воспроизведено на исходном и обновлённом компонентах в Chrome 158. При динамической вставке обе темы работают. Исправление механизма регистрации или наследования требует отдельного согласования.
- **`coral-feature` и общий контракт темы**. Решение о fallback для неизвестного или пустого значения `theme` отложено.
- **`coral-button-group`**. Наследование формы и темы при переносе исправлено. Перенос длинной подписи в узкой группе отложен по решению пользователя.
- **`coral-main-banner`**. Сохранены существующие слоты, выбор по ширине контейнера и теме Coral. Предполагается наличие изображений для обеих тем. Переход на `<picture>` отложен.
- **`coral-intro`**. Пробный предел `65ch` не вошёл в стили. Постоянная ширина текста требует отдельного решения.
- **`coral-icon`**. SVG-фильтр сохранён. Chrome заблокировал CSS-маски с Coral CDN из-за отсутствия `Access-Control-Allow-Origin`. Экспорт иконок из Figma и SVG-спрайт отложены. Принудительная перерисовка перенесена с хоста на псевдоэлемент. Safari/WebKit этот обход ещё не проверен.

## Проверки

Для `02e47a2` прошли обе проверки типов, сборка библиотеки и `git diff --check`. Базовые команды для следующих правок:

```sh
node_modules/.bin/vue-tsc --noEmit --incremental false -p tsconfig.app.json
node_modules/.bin/vue-tsc --noEmit --incremental false -p tsconfig.node.json
node --input-type=module -e 'import { build } from "vite"; await build({ configFile: "src/coral/lib/vite.config.ts", build: { write: false } });'
git diff --check
```
