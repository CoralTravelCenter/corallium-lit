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
        description: 'Кнопка запускает действие или открывает ссылку. Текст и иконки подсказывают, что произойдёт при нажатии.',
        defaults: { trait: 'vivid', shape: 'pill', size: 'large' },
        html: `<coral-button>
    <button type="button">Забронировать</button>
</coral-button>`,
        controls: { trait: traits, size: sizes, shape: shapes, disabled: false, 'icon-prefix': '', 'icon-suffix': '' },
    },
    'coral-button-group': {
        group: 'Кнопки',
        title: 'Группа кнопок',
        description: 'Объединяет связанные кнопки. Основное действие можно выделить цветом.',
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
        description: 'Стрелка для перехода между слайдами. Направление определяет значок и подпись для скринридера.',
        html: '<coral-nav-button preset="right"></coral-nav-button>',
        controls: { preset: ['right', 'left', 'up', 'down'], disabled: false, shape: shapes, label: '', icon: '' },
    },
    'coral-icon': {
        group: 'Иконки и метки',
        title: 'Иконка',
        description: 'Показывает значок из каталога или отдельного SVG-файла. Цвет символа и подложки настраивается раздельно.',
        defaults: { 'icon-size': '56px', 'symbol-size': '24px' },
        html: '<coral-icon icon="ui--sunlight--regular"></coral-icon>',
        controls: { src: '', icon: 'ui--sunlight--regular', 'icon-size': '56px', 'symbol-size': '24px', shape: shapes, 'back-color': '', 'fore-color': '' },
    },
    'coral-tag': {
        group: 'Иконки и метки',
        title: 'Метка',
        description: 'Короткая метка выделяет одну особенность тура или отеля. Рядом с текстом можно показать иконку.',
        html: '<coral-tag icon="ui--map--solid">Первая береговая линия</coral-tag>',
        controls: { icon: ['ui--map--solid', 'ui--sunlight--regular', 'ui--seawaves--regular', 'ui--calendar--regular', ''] },
    },
    'coral-feature': {
        group: 'Иконки и метки',
        title: 'Характеристика',
        description: 'Показывает факт об отеле или туре. К тексту можно добавить иконку и подложку.',
        html: `<coral-feature>
    <coral-icon slot="icon" icon="ui--seawaves--regular" back-color="transparent" fore-color="currentColor" aria-hidden="true"></coral-icon>
    <p>До моря пять минут пешком</p>
</coral-feature>`,
        controls: { variant: ['default', 'plain'] },
    },
    'coral-benefit': {
        group: 'Иконки и метки',
        title: 'Преимущество',
        description: 'Объясняет выгоду предложения. Заголовок называет преимущество, а текст уточняет условия.',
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
        description: 'Фотография заполняет отведённую область без искажений. Края снимка могут обрезаться. Поверх фото можно разместить название места и характеристики.',
        defaults: { 'features-place': 'start start' },
        html: `<div style="position:relative;isolation:isolate;aspect-ratio:16/9">
    <coral-image src="${photo}" alt="Курорт Mantera на берегу моря"></coral-image>
</div>`,
        controls: { src: photo, alt: 'Курорт Mantera на берегу моря', geotag: '', 'geotag-place': ['end start', 'end end', 'start end', 'start start'], 'features-place': ['start start', 'start end', 'end end', 'end start'] },
    },
    'coral-main-banner': {
        group: 'Изображения и баннеры',
        title: 'Главный баннер',
        description: 'Показывает главное предложение страницы. Объединяет фотографию, заголовок, пояснение и кнопки.',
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
        description: 'Заголовок и пояснение представляют раздел страницы. К ним можно добавить кнопку.',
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
        description: 'Карточка представляет отель или направление. Текст и кнопки можно разместить рядом с фотографией или поверх неё.',
        defaults: { trait: 'plain', layout: 'normal' },
        html: card('Mantera Resort & Congress'),
        controls: { trait: ['plain', 'vivid'], layout: ['normal', 'alt'], 'info-fraction': '1/2', 'auto-height': false },
    },
    'coral-tabs': {
        group: 'Навигация',
        title: 'Вкладки',
        description: 'Вкладки переключают разделы на одной странице. Одновременно виден один раздел.',
        html: tabsHtml(restTabs),
        controls: { label: 'Варианты отдыха' },
    },
    'coral-tab': {
        group: 'Навигация',
        title: 'Панель вкладки',
        description: 'Панель содержит текст или другие материалы одной вкладки. Она открывается при выборе соответствующей кнопки.',
        html: tabsHtml(restTabs),
        controls: {},
    },
    'coral-page-nav': {
        group: 'Навигация',
        title: 'Навигация по странице',
        description: 'Помогает перейти к нужному разделу длинной страницы. При прокрутке выделяет текущий раздел.',
        html: pageNavHtml(hotelSections),
        controls: { label: 'Об отеле' },
    },
    'coral-accordion': {
        group: 'Аккордеон и подсказки',
        title: 'Аккордеон',
        description: 'Скрывает подробности под заголовком. Нажатие на заголовок открывает или закрывает текст.',
        html: `<coral-accordion>
    <span slot="summary">Когда лучше бронировать отдых?</span>
    <p class="coral-text-base">Бронируйте заранее, чтобы выбрать подходящий отель и удобные даты вылета.</p>
</coral-accordion>`,
        controls: { open: false, faq: false, mode: ['multi', 'single'], name: '' },
    },
    'coral-tooltip': {
        group: 'Аккордеон и подсказки',
        title: 'Подсказка',
        description: 'Показывает короткое пояснение рядом с кнопкой. В подсказку можно добавить кнопку копирования.',
        html: `<coral-tooltip panel-label="Условия предложения" placement="bottom-end">
    <coral-button slot="trigger" trait="pale" size="small"><button type="button">Условия предложения</button></coral-button>
    <p class="coral-text-base">Стоимость зависит от даты вылета, категории номера и выбранного питания.</p>
</coral-tooltip>`,
        controls: { label: '', placement: ['bottom-end', 'bottom-start', 'bottom', 'top', 'top-start', 'top-end', 'right', 'right-start', 'right-end', 'left', 'left-start', 'left-end'], 'panel-label': 'Условия предложения', 'copy-value': '', 'copy-label': 'Скопировать' },
    },
    'coral-slider': {
        group: 'Слайдер',
        title: 'Слайдер',
        description: 'Показывает карточки в один ряд с возможностью перелистывания. Количество видимых карточек зависит от ширины блока.',
        html: `<coral-slider>
${resortCards.map(content => indent(slide(content))).join('\n')}
</coral-slider>`,
        controls: { layout: ['1 / 2 / 3', '1', '1 / 2'], gap: '24px', loop: false, align: ['start', 'center', 'end'], nav: ['on', 'off'], 'pager-scale': ['discrete', 'continuous', 'off'] },
    },
    'coral-slide': {
        group: 'Слайдер',
        title: 'Слайд',
        description: 'Один элемент слайдера. Внутри можно разместить карточку или другой материал.',
        html: `<coral-slider layout="1 / 2">
${indent(slide(card('Отдых на побережье')))}
${indent(slide(card('Открывайте новые места')))}
</coral-slider>`,
        controls: {},
    },
    'coral-pager': {
        group: 'Слайдер',
        title: 'Индикатор страниц',
        description: 'Показывает текущую позицию в списке. Точки позволяют перейти к нужной странице.',
        html: '<coral-pager scale="discrete" shifters="on"></coral-pager>',
        controls: { scale: ['discrete', 'continuous', 'off'], shifters: ['on', 'off'] },
    },
    'coral-collection': {
        group: 'Карточки и контент',
        title: 'Коллекция карточек',
        description: 'Собирает карточки в сетку или в один ряд с горизонтальной прокруткой. Число колонок меняется в зависимости от ширины блока.',
        html: `<coral-collection layout="1 strict / 2 strict / 3 strict" overflow="wrap">
    <h2 slot="heading">Горнолыжные курорты Турции</h2>
${resortCards.map(indent).join('\n')}
</coral-collection>`,
        controls: { overflow: ['wrap', 'scroll'], layout: ['1 strict / 2 strict / 3 strict', '1 strict / 2 strict', '1 strict / 2 strict / 4 strict', '1 strict', '1 strict / 2 auto / 3 auto'], 'items-trait': ['plain', 'vivid'], 'items-layout': ['normal', 'alt', 'alternate'], 'pager-scale': ['discrete', 'continuous', 'off'] },
    },
    'coral-contact': {
        group: 'Контакты',
        title: 'Контакт',
        description: 'Показывает телефон или электронную почту службы. Пояснение помогает понять, с каким вопросом обратиться.',
        html: contact,
        controls: {},
    },
    'coral-contact-list': {
        group: 'Контакты',
        title: 'Список контактов',
        description: 'Объединяет контакты нескольких служб под общим заголовком. На узком экране карточки располагаются друг под другом.',
        html: contactList(2),
        controls: {},
    },
    'coral-contact-generic': {
        group: 'Контакты',
        title: 'Контакты Coral',
        description: 'Показывает телефоны отдела по работе с частными клиентами и круглосуточной горячей линии для туристов. Номера и подписи уже заданы.',
        html: '<coral-contact-generic></coral-contact-generic>',
        controls: {},
    },
    'coral-popup': {
        group: 'Всплывающие элементы',
        title: 'Всплывающее окно',
        description: 'Показывает предложение или сообщение поверх страницы. Окно открывается по действию пользователя или автоматически.',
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
        description: 'Открывает предложение по нажатию на боковую кнопку. При ширине экрана от 1024 пикселей появляется боковая панель, на узком экране — всплывающее окно.',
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
        description: 'Компактная кнопка открывает ссылку или запускает действие. Рядом с иконкой можно показать короткую подпись.',
        html: `<div style="container: coral-bubble-header / inline-size">
    <coral-bubble><span slot="icon"></span><span slot="text"></span></coral-bubble>
</div>`,
        controls: { label: 'Выбрать отдых', 'redirect-to': 'https://www.coral.ru/' },
    },
    'coral-timer': {
        group: 'Таймер',
        title: 'Обратный отсчёт',
        description: 'Показывает, сколько времени осталось до конца предложения. Когда срок истекает, блок исчезает.',
        html: `<coral-timer id="story-travel-timer">
    <h3 slot="headline">До конца раннего бронирования</h3>
    <p slot="subline">Выберите отель и удобные даты для следующего путешествия.</p>
    <coral-button slot="link"><a href="https://www.coral.ru/" target="_blank" rel="noopener noreferrer">Выбрать тур</a></coral-button>
</coral-timer>`,
        controls: { timer: Math.floor(Date.now() / 60000) * 60000 + 90000000 },
    },
};
