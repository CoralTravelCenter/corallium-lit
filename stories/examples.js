const photo = 'https://b2ccdn.coral.ru/content/img/russia/mantera%20Resort%20Congress.png';
const traits = ['vivid', 'pale', 'ghost', 'inline'];
const sizes = ['large', 'medium', 'small', 'small / medium / large'];
const shapes = ['pill', 'rounded'];

const indent = markup => markup.replace(/^/gm, '    ');
const image = (slot) => `<coral-image slot="${slot}"${slot === 'visual-wide' ? '' : ' tone="dark" style="filter:brightness(.46)"'} src="${photo}" alt="Курорт Mantera на берегу моря"></coral-image>`;
const card = (heading) => `<coral-pictorial>
    ${image('visual-wide')}
    <h3 slot="heading">${heading}</h3>
    <p slot="body">Отдых у моря, прогулки по набережной и завтрак с видом на горы.</p>
    <coral-button slot="actions"><button type="button">Выбрать отель</button></coral-button>
</coral-pictorial>`;
const slide = heading => `<coral-slide>
${indent(card(heading))}
</coral-slide>`;
const contact = `<coral-contact>
    <coral-icon slot="icon" icon="ui--headphone--solid"></coral-icon>
    <a slot="action-link" href="tel:+74955021206">+7 (495) 502-12-06</a>
    <p slot="details">Поможем подобрать путешествие</p>
    <coral-button slot="action-button"><a href="tel:+74955021206">Позвонить</a></coral-button>
</coral-contact>`;
const tabs = `<coral-tabs label="Варианты отдыха">
    <coral-button slot="tabs"><button type="button">На море</button></coral-button>
    <coral-button slot="tabs"><button type="button">В горах</button></coral-button>
    <coral-tab><p class="coral-text-base">Песчаный пляж, тёплое море и семейные отели.</p></coral-tab>
    <coral-tab><p class="coral-text-base">Пешие маршруты и отдых среди горных вершин.</p></coral-tab>
</coral-tabs>`;

export const examples = {
    'coral-button': {
        group: 'Кнопки',
        title: 'Кнопка',
        description: '<coral-button> задаёт оформление кнопки или ссылки. Вложите <button> для действия или <a> для перехода по ссылке.',
        defaults: { trait: 'vivid', shape: 'pill', size: 'large' },
        html: `<coral-button>
    <button type="button">Забронировать</button>
</coral-button>`,
        controls: { trait: traits, size: sizes, shape: shapes, disabled: false, 'icon-prefix': '', 'icon-suffix': '' },
    },
    'coral-button-group': {
        group: 'Кнопки',
        title: 'Группа кнопок',
        description: 'Объедините связанные действия в <coral-button-group>. Добавьте primary к той <coral-button>, которую хотите выделить. Для равнозначных действий оставьте все кнопки без primary.',
        defaults: { size: 'large' },
        html: `<coral-button-group trait="ghost" primary-trait="vivid">
    <coral-button primary><button type="button">Выбрать тур</button></coral-button>
    <coral-button><button type="button">Сравнить варианты</button></coral-button>
</coral-button-group>`,
        controls: { trait: ['ghost', 'pale', 'vivid', 'inline'], 'primary-trait': traits, size: sizes, shape: shapes },
    },
    'coral-nav-button': {
        group: 'Кнопки',
        title: 'Кнопка навигации',
        description: 'Используйте <coral-nav-button> для перехода к соседнему элементу. В <coral-slider> стрелки создаются автоматически. Отдельная кнопка сама не переключает слайды — для этого нужен обработчик нажатия.',
        html: '<coral-nav-button preset="right"></coral-nav-button>',
        controls: { preset: ['right', 'left', 'up', 'down'], disabled: false, shape: shapes, label: '', icon: '' },
    },
    'coral-icon': {
        group: 'Иконки и метки',
        title: 'Иконка',
        description: 'В разделе «Основы → Иконки» найдите рисунок и нажмите на нужное начертание. Откроется <coral-icon> с выбранным именем. Настройте подложку и символ, затем скопируйте HTML. Для своего SVG укажите адрес файла в src.',
        defaults: { 'icon-size': '56px', 'symbol-size': '24px' },
        html: '<coral-icon icon="ui--sunlight--regular"></coral-icon>',
        controls: { src: '', icon: 'ui--sunlight--regular', 'icon-size': '56px', 'symbol-size': '24px', shape: shapes, 'back-color': '', 'fore-color': '' },
    },
    'coral-tag': {
        group: 'Иконки и метки',
        title: 'Метка',
        description: 'Используйте <coral-tag> для короткой характеристики тура или отеля. Напишите текст между тегами. Если смысл понятен без рисунка, выберите «Без иконки».',
        html: '<coral-tag icon="ui--map--solid">Первая береговая линия</coral-tag>',
        controls: { icon: ['ui--map--solid', 'ui--sunlight--regular', 'ui--seawaves--regular', 'ui--calendar--regular', ''] },
    },
    'coral-feature': {
        group: 'Иконки и метки',
        title: 'Характеристика',
        description: 'Показывайте отдельное свойство отеля или направления. Вариант plain подходит для списка без подложек.',
        html: `<coral-feature><coral-icon slot="icon" icon="ui--seawaves--regular" back-color="transparent" fore-color="currentColor" aria-hidden="true"></coral-icon>Море в пяти минутах от отеля</coral-feature>`,
        controls: { variant: ['default', 'plain'] },
    },
    'coral-benefit': {
        group: 'Иконки и метки',
        title: 'Преимущество',
        description: 'Объясняйте выгоду через короткий заголовок и конкретную деталь. Значение layout="header" располагает иконку рядом с заголовком.',
        html: `<coral-benefit>
    <coral-icon slot="icon" icon="ui--check--regular"></coral-icon>
    <h3 slot="headline">Всё для семейного отдыха</h3>
    <p>Детский клуб, бассейн и удобный выход на пляж.</p>
</coral-benefit>`,
        controls: { variant: ['light', 'accent', 'white'], layout: ['default', 'header'] },
    },
    'coral-image': {
        group: 'Изображения и баннеры',
        title: 'Изображение',
        description: 'Поместите изображение в контейнер с заданными размерами и position: relative. Укажите содержательный alt. Геометку и характеристики располагайте в разных углах изображения.',
        defaults: { 'features-place': 'start start' },
        html: `<div style="position:relative;isolation:isolate;aspect-ratio:16/9">
    <coral-image src="${photo}" alt="Курорт Mantera на берегу моря" geotag="Сочи" geotag-place="end start" features-place="start start">
        <coral-feature slot="features">Первая береговая линия</coral-feature>
    </coral-image>
</div>`,
        controls: { src: photo, alt: 'Курорт Mantera на берегу моря', geotag: 'Сочи', 'geotag-place': ['end start', 'end end', 'start end', 'start start'], 'features-place': ['start start', 'start end', 'end end', 'end start'] },
    },
    'coral-main-banner': {
        group: 'Изображения и баннеры',
        title: 'Главный баннер',
        description: 'На тёмном фото задайте tone="dark" для светлого текста. Для каждой темы передавайте подходящее изображение. Значение wide служит запасным для более узких контейнеров. В preface передайте надзаголовок, в line — заголовок, в subline — пояснение.',
        html: `<coral-main-banner>
    ${image('visual-wide-light')}
    ${image('visual-wide-dark')}
    <span slot="preface">Отдых в России</span>
    <h2 slot="line">Море ближе, чем кажется</h2>
    <p slot="subline">Выберите отель на побережье Сочи</p>
    <span slot="geotag">Сочи</span>
    <coral-button-group slot="actions"><coral-button><button type="button">Найти тур</button></coral-button></coral-button-group>
</coral-main-banner>`,
        controls: {},
    },
    'coral-intro': {
        group: 'Карточки и контент',
        title: 'Вступление',
        description: 'Объясните содержание раздела перед карточками. Передавайте заголовок, описание и действие в отдельные слоты.',
        html: `<coral-intro>
    <h2 slot="heading">Отели на любой вкус</h2>
    <p slot="body">Семейный отдых, активные выходные или спокойное путешествие вдвоём — найдите свой вариант.</p>
    <coral-button slot="actions"><button type="button">Посмотреть отели</button></coral-button>
</coral-intro>`,
        controls: {},
    },
    'coral-pictorial': {
        group: 'Карточки и контент',
        title: 'Карточка с изображением',
        description: 'Объединяйте фотографию, описание и действие. Значение layout="alt" меняет порядок блоков. Атрибут auto-height позволяет содержимому определять высоту в широком контейнере.',
        defaults: { trait: 'plain', layout: 'normal' },
        html: card('Mantera Resort & Congress'),
        controls: { trait: ['plain', 'vivid'], layout: ['normal', 'alt'], 'info-fraction': '1/2', 'auto-height': false },
    },
    'coral-tabs': {
        group: 'Навигация',
        title: 'Вкладки',
        description: 'Разделяйте близкое по смыслу содержимое без перехода на другую страницу. Порядок кнопок должен совпадать с порядком панелей.',
        html: tabs,
        controls: { label: 'Варианты отдыха' },
    },
    'coral-tab': {
        group: 'Навигация',
        title: 'Панель вкладки',
        description: 'Размещайте панель прямым потомком <coral-tabs>. Родитель управляет её видимостью и связью с кнопкой вкладки.',
        html: tabs,
        controls: {},
    },
    'coral-page-nav': {
        group: 'Навигация',
        title: 'Навигация по странице',
        description: 'Помогайте перейти к разделам длинной страницы. Используйте якорные ссылки на существующие уникальные id.',
        html: `<coral-page-nav label="Об отеле">
    <coral-button><a href="#story-page-nav-hotel">Об отеле</a></coral-button>
    <coral-button><a href="#story-page-nav-beach">Пляж</a></coral-button>
</coral-page-nav>
<section id="story-page-nav-hotel" style="min-height:320px;padding-block:32px"><h2 class="coral-heading-24">Об отеле</h2><p class="coral-text-base">Просторные номера и завтраки с видом на море.</p></section>
<section id="story-page-nav-beach" style="min-height:320px;padding-block:32px"><h2 class="coral-heading-24">Пляж</h2><p class="coral-text-base">Оборудованный пляж в пяти минутах ходьбы.</p></section>`,
        controls: { label: 'Об отеле' },
    },
    'coral-accordion': {
        group: 'Аккордеон и подсказки',
        title: 'Аккордеон',
        description: 'Скрывайте второстепенные подробности за понятным вопросом. Одинаковое name и mode single позволяют оставлять открытым один пункт.',
        html: `<coral-accordion name="story-travel-faq" mode="single">
    <span slot="summary">Когда лучше бронировать отдых?</span>
    <p class="coral-text-base">Бронируйте заранее, чтобы выбрать подходящий отель и удобные даты вылета.</p>
</coral-accordion>
<coral-accordion name="story-travel-faq" mode="single">
    <span slot="summary">Что взять в поездку?</span>
    <p class="coral-text-base">Проверьте документы, страховку и условия въезда перед путешествием.</p>
</coral-accordion>`,
        controls: { open: false, faq: false, mode: ['single', 'multi'], name: 'story-travel-faq' },
    },
    'coral-tooltip': {
        group: 'Аккордеон и подсказки',
        title: 'Подсказка',
        description: 'Размещайте в подсказке короткое пояснение. Открывайте её кнопкой, доступной с клавиатуры. Клавиша Escape закрывает панель.',
        html: `<div style="padding:48px 16px 140px">
    <coral-tooltip panel-label="Условия предложения" placement="bottom-end">
        <coral-button slot="trigger" trait="pale" size="small"><button type="button">Условия предложения</button></coral-button>
        <p class="coral-text-base">Стоимость зависит от даты вылета, категории номера и выбранного питания.</p>
    </coral-tooltip>
</div>`,
        controls: { label: '', placement: ['bottom-end', 'bottom-start', 'bottom', 'top', 'top-start', 'top-end', 'right', 'right-start', 'right-end', 'left', 'left-start', 'left-end'], 'panel-label': 'Условия предложения', 'copy-value': '', 'copy-label': 'Скопировать' },
    },
    'coral-slider': {
        group: 'Слайдер',
        title: 'Слайдер',
        description: 'Передавайте карточки в прямых дочерних элементах <coral-slide>. Меняйте ширину предпросмотра, чтобы проверить число видимых слайдов. Навигация и свайп работают внутри компонента.',
        html: `<coral-slider layout="1 / 2 / 3" gap="24px">
${indent(slide('Выходные у моря'))}
${indent(slide('Отдых с детьми'))}
${indent(slide('Путешествие вдвоём'))}
${indent(slide('Каникулы в Сочи'))}
</coral-slider>`,
        controls: { layout: ['1 / 2 / 3', '1', '1 / 2'], gap: '24px', loop: false, align: ['start', 'center', 'end'], nav: ['on', 'off'], 'pager-scale': ['discrete', 'continuous', 'off'] },
    },
    'coral-slide': {
        group: 'Слайдер',
        title: 'Слайд',
        description: 'Размещайте слайд непосредственно внутри <coral-slider>. Содержимое слайда может быть карточкой или произвольным блоком.',
        html: `<coral-slider layout="1 / 2">
${indent(slide('Отдых на побережье'))}
${indent(slide('Открывайте новые места'))}
</coral-slider>`,
        controls: {},
    },
    'coral-pager': {
        group: 'Слайдер',
        title: 'Индикатор страниц',
        description: 'Используйте дискретную шкалу для отдельных страниц или непрерывную для прогресса прокрутки. Состояние передаётся JS-свойствами itemsState и scrollState.',
        html: '<coral-pager scale="discrete" shifters="on"></coral-pager>',
        controls: { scale: ['discrete', 'continuous', 'off'], shifters: ['on', 'off'] },
    },
    'coral-collection': {
        group: 'Карточки и контент',
        title: 'Коллекция карточек',
        description: 'Выбирайте wrap для переноса карточек или scroll для горизонтальной прокрутки. В layout разделите настройки ширины знаком /. Параметр strict задаёт равные доли, auto учитывает ширину содержимого.',
        html: `<coral-collection layout="1 strict / 2 strict / 3 strict" overflow="wrap">
    <h2 slot="heading">Выберите свой отдых</h2>
${indent(card('Семейные каникулы'))}
${indent(card('Романтическое путешествие'))}
${indent(card('Активные выходные'))}
${indent(card('Отдых без спешки'))}
</coral-collection>`,
        controls: { overflow: ['wrap', 'scroll'], layout: ['1 strict / 2 strict / 3 strict', '1 strict / 2 strict', '1 strict', '1 strict / 2 auto / 3 auto'], 'items-trait': ['plain', 'vivid'], 'items-layout': ['normal', 'alt', 'alternate'], 'pager-scale': ['discrete', 'continuous', 'off'] },
    },
    'coral-contact': {
        group: 'Контакты',
        title: 'Контакт',
        description: 'Дайте пользователю понятный способ связи. Используйте tel: или mailto: и коротко поясняйте назначение контакта.',
        html: contact,
        controls: {},
    },
    'coral-contact-list': {
        group: 'Контакты',
        title: 'Список контактов',
        description: 'Собирайте контакты служб под общим заголовком. Каждую службу оформляйте отдельным <coral-contact>.',
        html: `<coral-contact-list>
    <h2 slot="heading">Мы на связи</h2>
${indent(contact)}
    <coral-contact>
        <coral-icon slot="icon" icon="ui--info--solid"></coral-icon>
        <a slot="action-link" href="mailto:support@coral.ru">support@coral.ru</a>
        <p slot="details">Вопросы о вашем путешествии</p>
        <coral-button slot="action-button"><a href="mailto:support@coral.ru">Написать</a></coral-button>
    </coral-contact>
</coral-contact-list>`,
        controls: {},
    },
    'coral-contact-generic': {
        group: 'Контакты',
        title: 'Контакты Coral',
        description: 'Используйте готовый блок стандартных контактов. Его содержимое задано компонентом и не настраивается через слоты.',
        html: '<coral-contact-generic></coral-contact-generic>',
        controls: {},
    },
    'coral-popup': {
        group: 'Всплывающие элементы',
        title: 'Всплывающее окно',
        description: 'Открывайте предложение по явному действию. Проверьте закрытие крестиком, клавишей Escape и нажатием на фон.',
        html: `<coral-button><button type="button" data-open-popup="story-travel-popup">Посмотреть предложение</button></coral-button>
<coral-popup id="story-travel-popup" label="Предложение для путешествия">
    <img slot="visual" src="https://b2ccdn.coral.ru/content/only_flight-popup.webp" alt="Путешествие самолётом">
    <h3 slot="headline">Добавим к отелю авиабилеты?</h3>
    <p slot="subline">Подберите удобные даты и подходящий рейс.</p>
    <ul slot="benefit"><li>Удобные даты вылета</li><li>Отели на любой вкус</li></ul>
    <coral-button slot="action"><a href="https://www.coral.ru/" target="_blank" rel="noopener noreferrer">Выбрать путешествие</a></coral-button>
    <small slot="attention">Пример оформления предложения.</small>
</coral-popup>`,
        controls: { variant: ['default', 'text'], label: 'Предложение для путешествия' },
    },
    'coral-aside': {
        group: 'Всплывающие элементы',
        title: 'Боковая панель',
        description: 'Предлагайте дополнительную возможность через боковую кнопку. На узком экране открывается модальный диалог, от 1024 px — боковая панель.',
        html: `<div style="min-height:240px">
    <p class="coral-text-base">Нажмите боковую кнопку «Предложение», чтобы открыть панель.</p>
    <coral-aside id="story-travel-aside" label="Предложение для вашего отдыха">
        <span slot="trigger">Предложение</span>
        <img slot="visual" src="https://b2ccdn.coral.ru/content/onl-widget.webp" alt="Иллюстрация предложения об отдыхе">
        <h3 slot="headline">Время планировать отдых</h3>
        <p slot="subline">Откройте подборку отелей для следующего путешествия.</p>
        <coral-button slot="action" size="small"><a href="https://www.coral.ru/" target="_blank" rel="noopener noreferrer">Посмотреть отели</a></coral-button>
    </coral-aside>
</div>`,
        controls: { label: 'Предложение для вашего отдыха' },
    },
    'coral-bubble': {
        group: 'Всплывающие элементы',
        title: 'Плавающая кнопка',
        description: 'Используйте компактный акцент для дополнительного действия. Атрибут redirect-to превращает его в ссылку. Без адреса это кнопка.',
        html: '<coral-bubble label="Выбрать отдых" redirect-to="https://www.coral.ru/"><span slot="icon">☀</span><span slot="text">Пора на море</span></coral-bubble>',
        controls: { label: 'Выбрать отдых', 'redirect-to': 'https://www.coral.ru/' },
    },
    'coral-timer': {
        group: 'Таймер',
        title: 'Обратный отсчёт',
        description: 'Показывайте срок действия предложения. Передавайте точную дату. По истечении срока или при ошибке даты содержимое скрывается.',
        html: `<coral-timer id="story-travel-timer">
    <h3 slot="headline">До конца раннего бронирования</h3>
    <p slot="subline">Выберите отель и удобные даты для следующего путешествия.</p>
    <coral-button slot="link"><a href="https://www.coral.ru/" target="_blank" rel="noopener noreferrer">Выбрать тур</a></coral-button>
</coral-timer>`,
        controls: { timer: new Date(Date.now() + 90061000).toISOString() },
    },
};
