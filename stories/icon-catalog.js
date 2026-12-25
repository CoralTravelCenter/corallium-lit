import { iconKeywords } from './icon-keywords.js';
import { validIconIds } from '../src/common/icons.ts';

// Цифры в конце имени обозначают другой рисунок с тем же назначением.
const keywords = {
    'Навигация и стрелки': {
        arrowdownleft: 'стрелка вниз влево', arrowdownright: 'стрелка вниз вправо',
        arrowupleft: 'стрелка вверх влево', arrowupright: 'стрелка вверх вправо перейти ссылка',
        downarrow: 'стрелка вниз', leftarrow: 'стрелка влево назад', rightarrow: 'стрелка вправо вперед', uparrow: 'стрелка вверх',
        chevronclose: 'шеврон закрыть', chevrondown: 'шеврон стрелка вниз раскрыть',
        chevrondownright: 'шеврон стрелка вниз вправо', chevronleft: 'шеврон стрелка влево назад',
        chevronright: 'шеврон стрелка вправо вперед', chevronup: 'шеврон стрелка вверх свернуть',
        back: 'назад вернуться', forward: 'вперед перейти', backward: 'назад вернуться',
        next: 'следующий вперед', previous: 'предыдущий назад', home: 'дом главная',
    },
    'Действия и редактирование': {
        add: 'добавить плюс создать', plus: 'плюс добавить', minus: 'минус убрать', remove: 'убрать удалить минус',
        check: 'галочка подтвердить готово', tick: 'галочка отметить готово', cross: 'крестик закрыть отмена',
        copy: 'копировать копия буфер', cut: 'вырезать ножницы', paste: 'вставить буфер',
        delete: 'удалить корзина', trash: 'удалить мусор корзина', edit: 'редактировать изменить карандаш',
        download: 'скачать загрузить', upload: 'загрузить отправить', floppydisk: 'дискета сохранить',
        refresh: 'обновить перезагрузить', share: 'поделиться отправить', text: 'текст шрифт',
        zoomin: 'приблизить увеличить масштаб лупа', zoomout: 'отдалить уменьшить масштаб лупа',
    },
    'Файлы и папки': {
        document: 'документ файл', adddocument: 'добавить документ файл', deletedocument: 'удалить документ файл',
        editdocument: 'редактировать документ файл', downloaddocument: 'скачать документ файл',
        uploaddocument: 'загрузить документ файл', fileattachment: 'файл вложение прикрепить скрепка',
        folder: 'папка каталог', addfolder: 'добавить папку создать', deletefolder: 'удалить папку',
        editfolder: 'изменить папку редактировать', downloadfolder: 'скачать папку', uploadfolder: 'загрузить папку',
        note: 'заметка запись', checklist: 'список задач чеклист',
    },
    'Пользователи и контакты': {
        user: 'пользователь человек аккаунт', profile: 'профиль пользователь аккаунт',
        usercheck: 'пользователь подтвержден галочка', userminus: 'убрать пользователя',
        userplus: 'добавить пользователя', usertimes: 'удалить пользователя',
        addressbook: 'адресная книга контакты', addcontact: 'добавить контакт',
        phone: 'телефон трубка звонок позвонить',
    },
    'Сообщения и уведомления': {
        chat: 'чат диалог сообщение', message: 'сообщение письмо почта', send: 'отправить сообщение самолет',
        notification: 'уведомление оповещение колокольчик', warning: 'предупреждение внимание опасность',
        errorsign: 'ошибка знак внимание', info: 'информация справка', help: 'помощь вопрос поддержка',
    },
    'Календарь и время': {
        calendar: 'календарь дата', addcalendar: 'добавить календарь дата событие',
        checkcalendar: 'календарь дата галочка', deletecalendar: 'удалить календарь дата',
        editcalendar: 'изменить календарь дата', timecalendar: 'календарь дата время часы',
        history: 'история время', time: 'время часы', watch: 'наручные часы время', stopwatch: 'секундомер таймер',
    },
    'Покупки и оплата': {
        cart: 'корзина покупки тележка', shoppingbag: 'пакет сумка покупки',
        creditcard: 'банковская карта кредитная оплата', payment: 'платеж оплата деньги',
        donate: 'пожертвование деньги', receipt: 'чек квитанция', ereceipt: 'электронный чек квитанция',
    },
    'Устройства и связь': {
        battery: 'батарея аккумулятор заряд', batterycharging: 'батарея аккумулятор зарядка',
        halfbattery: 'батарея половина заряда', lowbattery: 'батарея низкий заряд',
        bluetooth: 'блютуз беспроводной', desktop: 'компьютер монитор экран', mobile: 'смартфон телефон мобильный',
        memorycard: 'карта памяти', nomemorycard: 'нет карты памяти', signal: 'сигнал сеть', nosignal: 'нет сигнала сеть',
        simcard: 'сим карта', nosimcard: 'нет сим карты', smartwatch: 'умные часы',
        tethering: 'раздача интернета точка доступа', web: 'интернет сайт глобус',
        wifi: 'вайфай интернет сеть', nowifi: 'нет вайфая интернет сеть',
    },
    'Фото, видео и звук': {
        camera: 'камера фотоаппарат', cameraoff: 'камера выключена фото', picture: 'картинка изображение фото',
        flash: 'вспышка молния', flashoff: 'вспышка выключена', autoflash: 'автоматическая вспышка',
        video: 'видео камера', videooff: 'видео камера выключена', play: 'воспроизвести пуск',
        pause: 'пауза', playpause: 'воспроизвести пауза', stop: 'стоп остановить',
        headphone: 'наушники звук', deafen: 'отключить наушники звук', microphone: 'микрофон голос',
        microphoneoff: 'микрофон выключен', music: 'музыка нота', musicoff: 'музыка выключена',
        mute: 'без звука выключить', volumedown: 'громкость тише звук', volumeup: 'громкость громче звук',
    },
    'Безопасность': {
        lock: 'замок закрыть заблокировать пароль', unlock: 'замок открыть разблокировать',
        login: 'вход войти авторизация', logout: 'выход выйти', shield: 'щит защита безопасность',
        banned: 'запрет запрещено блокировка', eye: 'глаз показать пароль видимость', hide: 'скрыть глаз пароль',
    },
    'Интерфейс и настройки': {
        search: 'поиск найти лупа', filter: 'фильтр отбор', setting: 'настройки шестеренка параметры',
        controller: 'управление контроллер', darkmode: 'темная тема ночь луна', fullscreen: 'полный экран развернуть',
        minimized: 'свернуть окно', grid: 'сетка плитка', list: 'список', statistic: 'статистика график диаграмма',
        sortascending: 'сортировка по возрастанию', sortdescending: 'сортировка по убыванию',
        candyboxmenu: 'меню приложения сетка', equalmenu: 'меню полоски', hamburgermenu: 'меню бургер гамбургер',
        kebabmenu: 'меню еще точки', more: 'еще меню многоточие', favorite: 'избранное нравится сердце',
        bookmark: 'закладка сохранить избранное',
    },
    'Путешествия и природа': {
        briefcase: 'чемодан портфель багаж', building: 'здание отель гостиница',
        location: 'локация место геометка адрес', map: 'карта местность', navigate: 'навигация маршрут направление',
        seawaves: 'море волны вода пляж', sunlight: 'солнце свет погода лето',
    },
};

const categories = {
    accounting: 'Бухгалтерия', advertisement: 'Реклама', agriculture: 'Сельское хозяйство',
    arrows: 'Стрелки', autumn: 'Осень', building: 'Здания', business: 'Бизнес',
    camping: 'Кемпинг', chat: 'Чаты', cloudcomputing: 'Облачные технологии',
    coding: 'Программирование', college: 'Колледж', content: 'Контент',
    datetime: 'Дата и время', designgraphic: 'Графический дизайн', device: 'Устройства',
    education: 'Образование', email: 'Электронная почта', emoticon: 'Эмоции',
    farming: 'Фермерство', file: 'Файлы', folder: 'Папки', foodfruit: 'Еда и фрукты',
    furniture: 'Мебель', game: 'Игры', immigration: 'Иммиграция', indoorplant: 'Комнатные растения',
    infographic: 'Инфографика', kitchen: 'Кухня', library: 'Библиотека',
    locationandmap: 'Карты и геолокация', medical: 'Медицина', multimedia: 'Мультимедиа',
    natureecology: 'Природа и экология', networking: 'Сети', payment: 'Платежи',
    personalcomputer: 'Компьютеры', realestate: 'Недвижимость', security: 'Безопасность и защита',
    shape: 'Геометрические фигуры', shippinganddelivery: 'Доставка и логистика',
    shoppingecommerce: 'Интернет-магазины', smarthome: 'Умный дом', socialmedia: 'Социальные сети',
    sport: 'Спорт', spring: 'Весна', startup: 'Стартапы', strategy: 'Стратегия',
    summer: 'Лето', transportation: 'Транспорт', traveling: 'Путешествия', users: 'Пользователи',
    videomovies: 'Кино и видео', weather: 'Погода', webseo: 'Веб и SEO', wedding: 'Свадьба', winter: 'Зима',
};

const byTitle = new Map([...Object.keys(keywords), ...Object.values(categories)]
    .map(title => [title, { title, icons: [] }]));
const byName = new Map();
for (const id of validIconIds) {
    const [category, name, style] = id.split(/--?/);
    const key = category + '-' + name;
    if (!byName.has(key)) {
        const base = name.replace(/_2$/, '').replace(/\d+$/, '') || name;
        const ui = category === 'ui';
        const title = ui ? Object.keys(keywords).find(group => keywords[group][base]) : categories[category];
        const words = ui ? keywords[title]?.[base] : iconKeywords[base];
        if (!title || !words) throw new Error(`Укажите категорию и ключевые слова для ${id}`);
        const icon = { name, styles: {}, keywords: normalize(title + ' ' + words) };
        byTitle.get(title).icons.push(icon);
        byName.set(key, icon);
    }
    byName.get(key).styles[style] = id;
}

export const iconGroups = [...byTitle.values()];

function normalize(text) {
    return text.toLowerCase().replaceAll('ё', 'е').replaceAll('--', '-');
}

export function searchIcons(query, selected, category) {
    const terms = normalize(query).trim().split(/\s+/);
    return iconGroups.filter(group => !category || group.title === category)
        .map(({ title, icons }) => ({
            title,
            icons: icons.filter(({ styles, keywords }) => selected.some(style => {
                const id = styles[style];
                return id && terms.every(term => keywords.includes(term) || id.replaceAll('--', '-').includes(term));
            })),
        })).filter(group => group.icons.length);
}
