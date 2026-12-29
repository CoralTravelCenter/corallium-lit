export function normalizeRichText(item) {
    const answer = typeof item?.answer === 'string' ? item.answer : '';
    const links = normalizeLinks(answer, item?.links);
    const bold = ranges(item?.bold, answer.length);
    const italic = ranges(item?.italic, answer.length);
    return {
        answer,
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
export function renderAnswer(root, { answer, links = [], bold = [], italic = [] }, editing = false) {
    const doc = root.ownerDocument;
    root.replaceChildren();
    function append(parent, from, to, layers) {
        if (from >= to) return;
        if (!layers.length) {
            parent.append(answer.slice(from, to));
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
    append(root, 0, answer.length, [['a', links], ['strong', bold], ['em', italic]]);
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
