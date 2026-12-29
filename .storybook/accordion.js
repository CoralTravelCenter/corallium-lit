export const listTypes = ['ul', 'ol', 'plain'];

export function normalizeRichText(item) {
    const answer = typeof item?.answer === 'string' ? item.answer : '';
    const lists = answer.split('\n').map((_, index) => {
        const type = Array.isArray(item?.lists) && item.lists[index];
        return listTypes.includes(type) || (index && type === 'break') ? type : '';
    });
    const links = normalizeLinks(answer, item?.links);
    const bold = ranges(item?.bold, answer.length);
    const italic = ranges(item?.italic, answer.length);
    return {
        answer,
        ...(lists.some(type => listTypes.includes(type)) ? { lists } : {}),
        ...(links.length ? { links } : {}),
        ...(bold.length ? { bold } : {}),
        ...(italic.length ? { italic } : {}),
    };
}

export function normalizeItems(items, mode) {
    if (!Array.isArray(items)) return [];
    let opened = false;
    return items.map(item => {
        const open = item?.open === true && (mode !== 'single' || !opened);
        opened ||= open;
        return {
            question: typeof item?.question === 'string' ? item.question : '',
            ...normalizeRichText(item),
            open,
        };
    });
}

export function validHref(value) {
    if (typeof value !== 'string' || /[\s\\\u0000-\u001f]/u.test(value)) return false;
    if (/^mailto:/i.test(value)) return /^mailto:[^@?#/]+@[^@?#/]+(?:\?.*)?$/i.test(value);
    if (/^tel:/i.test(value)) return /^tel:\+?\d[\d().-]*$/i.test(value);
    return /^(https?:\/\/[^/]|\/(?!\/)|\.{1,2}\/|[?#].)/i.test(value)
        && URL.canParse(value, 'https://example.org');
}

function normalizeLinks(answer, links) {
    if (!Array.isArray(links)) return [];
    const result = [];
    for (const link of links) {
        const { start, end, href, newTab } = link ?? {};
        if (Number.isInteger(start) && Number.isInteger(end) && start >= (result.at(-1)?.end ?? 0)
            && end > start && end <= answer.length && answer.slice(start, end).trim() && validHref(href)) {
            result.push({ start, end, href, newTab: newTab === true });
        }
    }
    return result;
}

export function ranges(values, length) {
    if (!Array.isArray(values)) return [];
    const result = [];
    for (const { start, end } of values.filter(Boolean).sort((a, b) => a.start - b.start)) {
        if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || start >= end || end > length) continue;
        const last = result.at(-1);
        if (last && start <= last.end) last.end = Math.max(last.end, end);
        else result.push({ start, end });
    }
    return result;
}

// Ссылка остаётся одним элементом, даже если выделена только часть её текста.
export function renderAnswer(root, { answer, lists, links = [], bold = [], italic = [] }, editing = false) {
    const doc = root.ownerDocument;
    root.replaceChildren();
    function append(parent, from, to, layers) {
        if (from >= to) return;
        if (!layers.length) {
            const text = answer.slice(from, to);
            if (editing) parent.append(text);
            else text.split('\n').forEach((part, index) => {
                if (index) parent.append(doc.createElement('br'));
                parent.append(part);
            });
            return;
        }
        const [[tag, spans], ...rest] = layers;
        let offset = from;
        for (const span of spans) {
            if (span.end <= from || span.start >= to) continue;
            append(parent, offset, span.start, rest);
            const el = doc.createElement(tag);
            if (tag === 'a' && !editing) {
                el.setAttribute('href', span.href);
                if (span.newTab) {
                    el.target = '_blank';
                    el.rel = 'noopener noreferrer';
                }
            }
            offset = Math.min(to, span.end);
            append(el, Math.max(from, span.start), offset, rest);
            parent.append(el);
        }
        append(parent, offset, to, rest);
    }
    const layers = [['a', links], ['strong', bold], ['em', italic]];
    if (!lists) {
        append(root, 0, answer.length, layers);
        if (editing && answer.endsWith('\n')) root.append(doc.createElement('br'));
        return;
    }

    let offset = 0;
    let list;
    let previous;
    let number = 0;
    const lines = answer.split('\n');
    for (let index = 0; index < lines.length; index++) {
        const type = lists[index];
        let length = lines[index].length;
        while (lists[index + 1] === 'break') length += 1 + lines[++index].length;
        let block;
        if (editing) {
            // Маркер рисует CSS. Выделение и ссылки используют позиции исходного текста.
            if (offset) root.append('\n');
            block = doc.createElement('span');
            number = type === 'ol' ? number + 1 : 0;
            if (type) block.dataset.marker = number ? number + '.' : type === 'ul' ? '•' : '';
            root.append(block);
        } else if (type) {
            if (previous !== type) {
                list = doc.createElement(type === 'ol' ? 'ol' : 'ul');
                list.setAttribute('style', type === 'plain'
                    ? 'list-style: none; padding-inline-start: 0;'
                    : 'list-style-type: ' + (type === 'ol' ? 'decimal' : 'disc') + '; padding-inline-start: 2em;');
                if (type === 'plain') list.setAttribute('role', 'list');
                root.append(list);
            }
            block = doc.createElement('li');
            list.append(block);
        } else {
            block = doc.createElement('p');
            root.append(block);
        }
        append(block, offset, offset + length, layers);
        if (!length && !editing) block.append(doc.createElement('br'));
        offset += length + 1;
        previous = type;
    }
    if (editing && (!answer || answer.endsWith('\n'))) root.append(doc.createElement('br'));
}

export const questionTags = ['span', 'div', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'];
export const answerTags = ['p', 'div', 'span'];
export const gaps = Array.from({ length: 17 }, (_, index) => index * 4);

// Проверяем также Args из URL и черновики до появления настроек разметки.
export function markupOptions(args) {
    return {
        questionTag: questionTags.includes(args.questionTag) ? args.questionTag : 'span',
        answerTag: answerTags.includes(args.answerTag) ? args.answerTag : 'p',
        wrapSection: args.wrapSection !== false,
        gap: gaps.includes(args.gap) ? args.gap : 12,
    };
}
