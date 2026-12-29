import Typograf from 'typograf';

// Только редакторские правила: разметка и технические значения остаются исходными.
const typograf = new Typograf({ locale: ['ru'] });
typograf.disableRule('*');
for (const rule of [
    'common/space/delRepeatSpace', 'common/space/delBeforePunctuation',
    'common/space/afterComma', 'common/space/afterColon', 'common/space/afterSemicolon',
    'common/space/afterExclamationMark', 'common/space/afterQuestionMark',
    'common/space/bracket', 'common/space/beforeBracket',
    'common/punctuation/quote', 'common/punctuation/hellip',
    'common/nbsp/afterShortWord', 'common/nbsp/afterShortWordByList',
    'ru/dash/main', 'ru/dash/years', 'ru/dash/time',
    'ru/nbsp/m', 'ru/nbsp/mln', 'ru/nbsp/dayMonth', 'ru/nbsp/rubleKopek',
]) typograf.enableRule(rule);

// Почтовый адрес сохраняется целиком до конца строки; номер телефона — от 7 цифр.
const protectedText = /(?:https?:\/\/|www\.)[^\s<>]+|[\w.+-]+@[\w.-]+\.[a-zа-я]{2,}|(?:\+?\d[\d ()-]{5,}\d)(?!\s*(?:₽|руб|кг|км|ноч|зв[её]зд))|(?<![\p{L}\p{N}])(?:\d{6},?\s*)?(?:г\.|ул\.|улица(?!\p{L})|проспект(?!\p{L})|пр-т(?!\p{L})|переулок(?!\p{L})|пер\.|наб\.|набережная(?!\p{L})|шоссе(?!\p{L}))[^\n;]+/giu;
const units = /([0-9]) (₽|руб\.?|коп\.?|€|\$|кг|г|мг|т|км|м|см|мм|м²|м³|л|мл|°C|%|ч|мин|сек|дн(?:ей|я)?|день|ноч(?:ь|и|ей)|зв[её]зд(?:а|ы)?)(?=$|[^\p{L}\p{N}])/giu;

export function typographyText(text, enabled = true) {
    if (!enabled || !text) return text;
    // Обрабатываем строки независимо: ручные переносы и отступы между тегами сохраняются.
    return text.split('\n').map(line => {
        if (!line.trim()) return line;
        const safe = [];
        const protect = value => `\uE000${safe.push(value) - 1}\uE001`;
        const leading = line.match(/^[ \t\r]+/)?.[0] ?? '';
        const trailing = line.match(/[ \t\r]+$/)?.[0] ?? '';
        let content = line.slice(leading.length, line.length - trailing.length || undefined)
            .replace(protectedText, match => {
                if (/^\d{3}-\d{4}$/.test(match)) return protect(match);
                // Группы разрядов цены не являются телефонными номерами.
                if (!/[a-zа-яё@]/i.test(match) && !match.startsWith('+') &&
                    (match.replace(/\D/g, '').length < 7 || /^[\d ]+$/.test(match) || /^\d+\s*-\s*\d+$/.test(match))) return match;
                return protect(match);
            })
            .replace(/[<&>]/g, protect);
        content = content.replace(/(?<![\p{L}\d])(\d+(?:[.,]\d+)?) *[-–] *(\d+(?:[.,]\d+)?)(?![\p{L}\d])/gu, '$1–$2');
        content = typograf.execute(content)
            .replace(/(?<=\d)[ \u00a0](?=\d{3}(?:[ \u00a0]\d{3})*(?:[ \u00a0]*(?:₽|руб|€|\$)))/g, '\u00a0')
            .replace(units, '$1\u00a0$2')
            .replace(/\uE000(\d+)\uE001/g, (_, index) => safe[index]);
        // Предлог перед inline-элементом тоже связываем со следующим словом.
        const endSpace = trailing && /(?:^|[\s(«])(?:[а-яё]{1,2}|без|для|или|над|под|при|про|через)$/iu.test(content)
            ? '\u00a0' + trailing.slice(1) : trailing;
        return leading + content + endSpace;
    }).join('\n');
}

export function applyTypography(fragment, enabled = true) {
    if (!enabled) return;
    for (const element of fragment.querySelectorAll('[geotag]')) {
        element.setAttribute('geotag', typographyText(element.getAttribute('geotag')));
    }
    const walker = document.createTreeWalker(fragment, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        // Разметку кода и машинные значения копирования не редактируем.
        if (node.parentElement?.closest('script, style, pre, code, textarea, svg, address, [data-typography="off"]')) continue;
        if (node.parentElement?.closest('a[href^="tel:" i]') && /^[+\d\s().-]+$/.test(node.textContent)) continue;
        if (node.parentElement?.closest('coral-tooltip strong') &&
            node.parentElement.closest('coral-tooltip').getAttribute('copy-value') === node.textContent) continue;
        node.textContent = typographyText(node.textContent);
    }
}

// Play сравнивает результат с обработанным текстом, не меняя исходные Controls.
export function typographyArgs(args, globals) {
    const content = /^(?:heading|titleText|description|text\d*|name\d+|actionLabel|secondLabel|eyebrow|caption|location|geotag|feature|extraFeature|firstTag|secondTag|triggerText|message|details|(?:phone|email|secondPhone|secondEmail)Details|notice|attention|benefits|question\d+|answer\d+)$/;
    return Object.fromEntries(Object.entries(args).map(([key, value]) => [key,
        content.test(key) && typeof value === 'string' ? typographyText(value, globals?.typography !== false) : value,
    ]));
}

// Тот же набор выполняется локально в Node и в скрытой проверочной истории.
export const typographyCases = [
    ['Отдых на море и в горах', 'Отдых на\u00a0море и\u00a0в\u00a0горах'],
    ['7 ночей, 5 звезд, 5 кг, 150 000 ₽', '7\u00a0ночей, 5\u00a0звезд, 5\u00a0кг, 150\u00a0000\u00a0₽'],
    ['"Отдых" - это 5-10 дней...', '«Отдых»\u00a0— это 5–10\u00a0дней…'],
    ['Отдых  у моря\n\nв Сочи', 'Отдых у\u00a0моря\n\nв\u00a0Сочи'],
    ['2025-2026, 1000-1500 ₽, 7 - 10 ночей', '2025–2026, 1000–1500\u00a0₽, 7–10\u00a0ночей'],
    ['8-800-555-35-35', '8-800-555-35-35'],
    ['123-4567', '123-4567'],
    ['Позвонить в офис', 'Позвонить в\u00a0офис'],
    ['+7 (495) 123-45-67', '+7 (495) 123-45-67'],
    ['info@example.org', 'info@example.org'],
    ['https://example.org/a--b?q=5-10', 'https://example.org/a--b?q=5-10'],
    ['улица Мира - 1', 'улица Мира - 1'],
    ['г. Москва, ул. Ленина, д. 5', 'г. Москва, ул. Ленина, д. 5'],
    ['Текст <strong> и &nbsp;', 'Текст <strong> и\u00a0&nbsp;'],
];
