const photo = 'https://b2ccdn.coral.ru/content/img/russia/mantera%20Resort%20Congress.png';
const traits = ['vivid', 'pale', 'ghost', 'inline'];
const sizes = ['large', 'medium', 'small', 'small / medium / large'];
const shapes = ['pill', 'rounded'];

const indent = markup => markup.replace(/^/gm, '    ');
export const campaignBanner = 'https://b2ccdn.coral.ru/content/doc/action/content_main_banner';
const bannerImage = slot => `<coral-image slot="${slot}" tone="light" src="${campaignBanner}.webp" alt=""></coral-image>`;
const card = (heading, src = photo, alt = 'Курорт Mantera на берегу моря',
    body = 'Отдых у моря, прогулки по набережной и завтрак с видом на горы.', action = 'Выбрать отель') => `<coral-pictorial>
    <coral-image slot="visual-wide" src="${src}" alt="${alt}"></coral-image>
    <h3 slot="heading">${heading}</h3>
    <p slot="body">${body}</p>
    <coral-button slot="actions"><button type="button">${action}</button></coral-button>
</coral-pictorial>`;
const skiResorts = [
    ['Паландокен', 6, 'Трассы для опытных лыжников и широкие склоны для первых спусков.'],
    ['Эрджиес', 7, 'Катание на склонах вулкана.'],
    ['Улудаг', 5, 'Семейные отели в сосновом лесу. После катания можно отправиться на прогулку по национальному парку.'],
    ['Карталкая', 1, 'Зимние выходные в горах Кёроглу.'],
];
const resortCards = skiResorts.map(([name, id, body]) => card(name,
    `https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_${id}.webp`,
    `Горнолыжный курорт ${name}`, body, 'Подробнее'));
const slide = content => `<coral-slide>
${indent(content)}
</coral-slide>`;
export const singleSlide = `<coral-slider>
${indent(slide(resortCards[0]))}
</coral-slider>`;
export const phoneContact = { phone: '+7 (495) 502‑12‑06', icon: 'ui--headphone--solid', details: 'Вопросы по заказу', actionLabel: 'Позвонить' };
export const emailContact = { email: 'ski@example.org', icon: 'email-envelope-solid', details: 'Подбор горнолыжного тура', actionLabel: 'Написать' };
const contact = `<coral-contact>
    <coral-icon slot="icon"></coral-icon>
    <a slot="action-link"></a>
    <p slot="details"></p>
    <coral-button slot="action-button"><a></a></coral-button>
</coral-contact>`;
export const contactList = count => `<coral-contact-list>
    <h2 slot="heading">Мы на связи</h2>
${Array(count).fill(indent(contact)).join('\n')}
</coral-contact-list>`;
export const restTabs = [
    ['На море', 'Песчаный пляж, тёплое море и семейные отели.'],
    ['В горах', 'Пешие маршруты и отдых среди горных вершин.'],
];

export const hotelSections = [
    ['Об отеле', 'Просторные номера и завтраки с видом на море.', 'hotel'],
    ['Пляж', 'Оборудованный пляж в пяти минутах ходьбы.', 'beach'],
];

export function tabsHtml(items) {
    const buttons = items.map(([name, , options = '']) =>
        `    <coral-button slot="tabs"${options}><button type="button">${name}</button></coral-button>`);
    const panels = items.map(([, text]) => `    <coral-tab><p class="coral-text-base">${text}</p></coral-tab>`);
    return ['<coral-tabs label="Варианты отдыха">', ...buttons, ...panels, '</coral-tabs>'].join('\n');
}

export function pageNavHtml(items) {
    const buttons = items.map(([name, , id]) =>
        `    <coral-button><a href="#story-page-nav-${id}">${name}</a></coral-button>`);
    const sections = items.map(([name, text, id]) => `<section id="story-page-nav-${id}">
    <h2 class="coral-heading-24">${name}</h2>
    <p class="coral-text-base">${text}</p>
</section>`);
    return ['<coral-page-nav label="Об отеле">', ...buttons, '</coral-page-nav>', ...sections].join('\n');
}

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
        group: 'Слайдер',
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
        description: 'Для короткой метки вроде «Первая линия» используйте <coral-tag>. Если нужно уточнить расстояние или условия, выберите <coral-feature> и напишите конкретный факт об отеле.',
        html: `<coral-feature>
    <coral-icon slot="icon" icon="ui--seawaves--regular" back-color="transparent" fore-color="currentColor" aria-hidden="true"></coral-icon>
    <p>До моря пять минут пешком</p>
</coral-feature>`,
        controls: { variant: ['default', 'plain'] },
    },
    'coral-benefit': {
        group: 'Иконки и метки',
        title: 'Преимущество',
        description: 'Используйте <coral-benefit>, чтобы объяснить выгоду для туриста. В заголовке назовите преимущество, а в описании уточните, что входит в предложение.',
        html: `<coral-benefit>
    <coral-icon slot="icon" icon="ui--check--regular" aria-hidden="true"></coral-icon>
    <h3 slot="headline">Всё для семейного отдыха</h3>
    <p>Детский клуб, бассейн и удобный выход на пляж.</p>
</coral-benefit>`,
        controls: { variant: ['light', 'accent', 'white'], layout: ['default', 'header'] },
    },
    'coral-image': {
        group: 'Изображения и баннеры',
        title: 'Изображение',
        description: 'Используйте <coral-image> для фотографии отеля или направления. Компонент заполняет контейнер и обрезает края снимка без искажений. Задайте контейнеру position: relative, isolation: isolate и высоту или пропорции, например aspect-ratio: 16/9.',
        defaults: { 'features-place': 'start start' },
        html: `<div style="position:relative;isolation:isolate;aspect-ratio:16/9">
    <coral-image src="${photo}" alt="Курорт Mantera на берегу моря"></coral-image>
</div>`,
        controls: { src: photo, alt: 'Курорт Mantera на берегу моря', geotag: '', 'geotag-place': ['end start', 'end end', 'start end', 'start start'], 'features-place': ['start start', 'start end', 'end end', 'end start'] },
    },
    'coral-main-banner': {
        group: 'Изображения и баннеры',
        title: 'Главный баннер',
        description: 'Используйте <coral-main-banner> для главного предложения страницы. Начните с фотографии и заголовка. Добавьте пояснение, место и кнопки по необходимости. В поле «Тема» выберите «Светлая», «Тёмная» или «Для 2 тем». В HTML останутся только изображения для выбранных тем.',
        html: `<coral-main-banner>
    ${bannerImage('visual-wide-light')}
    ${bannerImage('visual-wide-dark')}
    <h1 slot="line">Предновогодние<br>скидки</h1>
</coral-main-banner>`,
        controls: {
            'preface-width': '', 'line-width': '', 'line-weight': [600, 300, 400, 500, 700, 800], 'subline-width': '',
        },
    },
    'coral-intro': {
        group: 'Карточки и контент',
        title: 'Текст и заголовок',
        description: 'Используйте <coral-intro> перед подборкой. Назовите раздел в заголовке, поясните, что объединяет предложения, и при необходимости добавьте кнопку.',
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
        description: 'Покажите один отель или направление. В варианте plain текст расположен рядом с фотографией или под ней, в vivid — поверх снимка. Чтобы сравнить normal и alt, выберите «Компьютер» в меню Viewport на верхней панели Storybook.',
        defaults: { trait: 'plain', layout: 'normal' },
        html: card('Mantera Resort & Congress'),
        controls: { trait: ['plain', 'vivid'], layout: ['normal', 'alt'], 'info-fraction': '1/2', 'auto-height': false },
    },
    'coral-tabs': {
        group: 'Навигация',
        title: 'Вкладки',
        description: 'Разделяйте близкое по смыслу содержимое без перехода на другую страницу. Порядок кнопок должен совпадать с порядком панелей.',
        html: tabsHtml(restTabs),
        controls: { label: 'Варианты отдыха' },
    },
    'coral-tab': {
        group: 'Навигация',
        title: 'Панель вкладки',
        description: 'Размещайте панель прямым потомком <coral-tabs>. Родитель управляет её видимостью и связью с кнопкой вкладки.',
        html: tabsHtml(restTabs),
        controls: {},
    },
    'coral-page-nav': {
        group: 'Навигация',
        title: 'Навигация по странице',
        description: 'Помогайте перейти к разделам длинной страницы. Используйте якорные ссылки на существующие уникальные id.',
        html: pageNavHtml(hotelSections),
        controls: { label: 'Об отеле' },
    },
    'coral-accordion': {
        group: 'Аккордеон и подсказки',
        title: 'Аккордеон',
        description: 'Поместите вопрос в slot="summary", а ответ — внутрь <coral-accordion> без имени слота. Нажмите на вопрос, чтобы показать или скрыть ответ.',
        html: `<coral-accordion>
    <span slot="summary">Когда лучше бронировать отдых?</span>
    <p class="coral-text-base">Бронируйте заранее, чтобы выбрать подходящий отель и удобные даты вылета.</p>
</coral-accordion>`,
        controls: { open: false, faq: false, mode: ['multi', 'single'], name: '' },
    },
    'coral-tooltip': {
        group: 'Аккордеон и подсказки',
        title: 'Подсказка',
        description: 'Размещайте в подсказке короткое пояснение. Открывайте её кнопкой, доступной с клавиатуры. Клавиша Escape закрывает панель.',
        html: `<coral-tooltip panel-label="Условия предложения" placement="bottom-end">
    <coral-button slot="trigger" trait="pale" size="small"><button type="button">Условия предложения</button></coral-button>
    <p class="coral-text-base">Стоимость зависит от даты вылета, категории номера и выбранного питания.</p>
</coral-tooltip>`,
        controls: { label: '', placement: ['bottom-end', 'bottom-start', 'bottom', 'top', 'top-start', 'top-end', 'right', 'right-start', 'right-end', 'left', 'left-start', 'left-end'], 'panel-label': 'Условия предложения', 'copy-value': '', 'copy-label': 'Скопировать' },
    },
    'coral-slider': {
        group: 'Слайдер',
        title: 'Слайдер',
        description: 'Поместите каждую карточку в отдельный <coral-slide> прямо внутри <coral-slider>. В меню Viewport выберите «Телефон», «Планшет» или «Компьютер», чтобы сравнить число видимых карточек. Боковые стрелки видны при ширине окна от 1201 px. На узком экране листайте карточки жестом или нажимайте точки.',
        html: `<coral-slider>
${resortCards.map(content => indent(slide(content))).join('\n')}
</coral-slider>`,
        controls: { layout: ['1 / 2 / 3', '1', '1 / 2'], gap: '24px', loop: false, align: ['start', 'center', 'end'], nav: ['on', 'off'], 'pager-scale': ['discrete', 'continuous', 'off'] },
    },
    'coral-slide': {
        group: 'Слайдер',
        title: 'Слайд',
        description: 'Размещайте слайд непосредственно внутри <coral-slider>. Содержимое слайда может быть карточкой или произвольным блоком.',
        html: `<coral-slider layout="1 / 2">
${indent(slide(card('Отдых на побережье')))}
${indent(slide(card('Открывайте новые места')))}
</coral-slider>`,
        controls: {},
    },
    'coral-pager': {
        group: 'Слайдер',
        title: 'Индикатор страниц',
        description: 'Точки позволяют выбрать страницу, а непрерывная шкала показывает положение в списке. В <coral-slider> индикатор уже встроен. Для отдельного <coral-pager> скопируйте вместе с HTML скрипт из примера. Он переключает пять страниц.',
        html: '<coral-pager scale="discrete" shifters="on"></coral-pager>',
        controls: { scale: ['discrete', 'continuous', 'off'], shifters: ['on', 'off'] },
    },
    'coral-collection': {
        group: 'Карточки и контент',
        title: 'Коллекция карточек',
        description: 'Соберите несколько <coral-pictorial> в <coral-collection>. В режиме wrap карточки переносятся на следующую строку. В режиме scroll они идут в один ряд, который можно прокручивать.',
        html: `<coral-collection layout="1 strict / 2 strict / 3 strict" overflow="wrap">
    <h2 slot="heading">Горнолыжные курорты Турции</h2>
${resortCards.map(indent).join('\n')}
</coral-collection>`,
        controls: { overflow: ['wrap', 'scroll'], layout: ['1 strict / 2 strict / 3 strict', '1 strict / 2 strict', '1 strict / 2 strict / 4 strict', '1 strict', '1 strict / 2 auto / 3 auto'], 'items-trait': ['plain', 'vivid'], 'items-layout': ['normal', 'alt', 'alternate'], 'pager-scale': ['discrete', 'continuous', 'off'] },
    },
    'coral-contact': {
        group: 'Контакты',
        title: 'Контакт',
        description: 'Выберите пример с телефоном или электронной почтой. Введите номер или адрес без префикса и поясните, с каким вопросом обратиться. Перед публикацией замените адрес из примера на рабочий.',
        html: contact,
        controls: {},
    },
    'coral-contact-list': {
        group: 'Контакты',
        title: 'Список контактов',
        description: 'Объедините способы связи в одном блоке. Для каждой службы укажите телефон или почту и пояснение. Очистите заголовок, если он уже есть на странице. Перед публикацией замените адреса из домена example.org на рабочие.',
        html: contactList(2),
        controls: {},
    },
    'coral-contact-generic': {
        group: 'Контакты',
        title: 'Контакты Coral',
        description: 'Вставьте готовый блок для связи с отделом по работе с частными клиентами и круглосуточной горячей линией для туристов. Оба номера и подписи уже заданы в компоненте.',
        html: '<coral-contact-generic></coral-contact-generic>',
        controls: {},
    },
    'coral-popup': {
        group: 'Всплывающие элементы',
        title: 'Всплывающее окно',
        description: 'Для предложения с фотографией выберите обычное окно, для короткого сообщения — текстовое. Скопируйте HTML вместе со скриптом открытия. Закрыть окно можно кнопкой, клавишей Escape или нажатием на фон.',
        html: `<coral-button><button type="button" data-open-popup="story-travel-popup">Посмотреть предложение</button></coral-button>
<coral-popup id="story-travel-popup" label="Предложение для путешествия">
    <img slot="visual" src="https://b2ccdn.coral.ru/content/only_flight-popup.webp" alt="Путешествие самолётом">
    <h3 slot="headline">Добавим к отелю авиабилеты?</h3>
    <p slot="subline">Подберите удобные даты и подходящий рейс.</p>
    <ul slot="benefit"><li>Удобные даты вылета</li><li>Отели на любой вкус</li></ul>
    <coral-button slot="action"><a href="https://www.coral.ru/" target="_blank" rel="noopener noreferrer">Выбрать путешествие</a></coral-button>
    <small slot="attention">Пример оформления предложения.</small>
</coral-popup>`,
        controls: { variant: ['default', 'text'], 'close-variant': ['auto', 'icon', 'text'], label: 'Предложение для путешествия' },
    },
    'coral-aside': {
        group: 'Всплывающие элементы',
        title: 'Боковая панель',
        description: 'Предлагайте дополнительную возможность через боковую кнопку. На узком экране открывается модальный диалог, от 1024 px — боковая панель.',
        html: `<coral-aside id="story-travel-aside" label="Предложение для вашего отдыха">
    <span slot="trigger">Туры</span>
    <img slot="visual" src="https://b2ccdn.coral.ru/content/onl-widget.webp" alt="Иллюстрация предложения об отдыхе">
    <h3 slot="headline">Время планировать отдых</h3>
    <p slot="subline">Откройте подборку отелей для следующего путешествия.</p>
    <coral-button slot="action" size="small"><a href="https://www.coral.ru/" target="_blank" rel="noopener noreferrer">Посмотреть отели</a></coral-button>
</coral-aside>`,
        controls: { label: 'Предложение для вашего отдыха' },
    },
    'coral-bubble': {
        group: 'Всплывающие элементы',
        title: 'Плавающая кнопка',
        description: 'Для перехода на сайт укажите адрес в redirect-to. Без адреса кнопка может раскрыть пояснение на той же странице. В примере с обработчиком скопируйте и HTML, и скрипт.',
        html: `<div style="container: coral-bubble-header / inline-size">
    <coral-bubble><span slot="icon"></span><span slot="text"></span></coral-bubble>
</div>`,
        controls: { label: 'Выбрать отдых', 'redirect-to': 'https://www.coral.ru/' },
    },
    'coral-timer': {
        group: 'Таймер',
        title: 'Обратный отсчёт',
        description: 'Выберите на календаре дату и время по местному времени компьютера. В HTML сохранится тот же момент в UTC. Когда срок истечёт, блок исчезнет. Пояснение о завершении видно только в Storybook.',
        html: `<coral-timer id="story-travel-timer">
    <h3 slot="headline">До конца раннего бронирования</h3>
    <p slot="subline">Выберите отель и удобные даты для следующего путешествия.</p>
    <coral-button slot="link"><a href="https://www.coral.ru/" target="_blank" rel="noopener noreferrer">Выбрать тур</a></coral-button>
</coral-timer>`,
        controls: { timer: Math.floor(Date.now() / 60000) * 60000 + 90000000 },
    },
};
