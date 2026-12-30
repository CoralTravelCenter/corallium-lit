import React, { useState } from 'react';
import { validLayoutKeys } from '../../src/common/types.ts';
import { Field, Markup, Section, Select, Toggle } from './Fields.jsx';
import { Card, Tag, NestedEditor } from './Content.jsx';
import { SortableList } from './SortableList.jsx';
import { Actions } from './Actions.jsx';
import { imageUrl } from './model.js';
import { corners, fractionOf, photoSets, visualError, widths } from './visualModel.js';

function Preview({ src }) {
    const [size, setSize] = useState('');
    const [attempt, retry] = useState(0);
    return <>
        <img key={attempt} className="cb-preview cb-photo" src={src} alt="" hidden={size === false}
            referrerPolicy="no-referrer" onError={() => setSize(false)} onLoad={({ currentTarget: img }) => {
                const { naturalWidth: w, naturalHeight: h } = img;
                let a = w, b = h;
                while (b) [a, b] = [b, a % b];
                setSize(w + ' × ' + h + ' px · ' + w / a + ':' + h / a);
            }} />
        <small aria-live="polite">{size === false ? <>Не удалось загрузить фото. HTML доступен.{' '}
            <button onClick={() => { setSize(''); retry(attempt + 1); }}>Проверить снова</button></> : size || 'Загрузка…'}</small>
    </>;
}

function Photos({ args, update, banner, image }) {
    const standard = banner && args.variant !== 'nlp';
    const adaptive = !image && args.variant !== 'nlp';
    const [dark, setDark] = useState(false);
    const sets = photoSets(args, banner);
    const [theme, sources] = sets[dark && args.separate && sets.length > 1 ? 1 : 0];
    const night = args.separate && theme === 'dark';
    function change(key, patch) {
        update({ [night ? 'night' : 'photos']: { ...sources, [key]: { ...sources[key], ...patch } } });
    }
    function source(key) {
        const { src, tone } = sources[key];
        const valid = imageUrl(src.trim());
        return <div key={key} className="cb-source">
            <Field label={key === 'wide' ? 'Адрес изображения' : widths[key]} value={src}
                placeholder={key === 'wide' ? 'https://' : 'Использовать следующий размер'}
                aria-invalid={!valid && (key === 'wide' || !!src.trim())} change={src => change(key, { src })} />
            {valid && <Preview key={src.trim()} src={src.trim()} />}
            {standard && src.trim() && <Select label="Фон изображения" options={['light', 'dark']}
                labels={{ light: 'Светлый', dark: 'Тёмный' }} value={tone} change={tone => change(key, { tone })} />}
        </div>;
    }
    return <Section title="Изображение">
        {standard && <>
            <Select label="Тема баннера" options={['inherit', 'light', 'dark']} value={args.theme} change={theme => update({ theme })}
                labels={{ inherit: 'Наследовать от страницы', light: 'Светлая', dark: 'Тёмная' }} />
            <Toggle label="Разные изображения по теме" checked={args.separate}
                change={separate => update({ separate, ...(separate && !args.night.wide.src && { night: args.photos }) })} />
            {args.separate && sets.length > 1 && <div className="cb-segments">
                <button aria-pressed={!dark} onClick={() => setDark(false)}>Светлая тема</button>
                <button aria-pressed={dark} onClick={() => setDark(true)}>Тёмная тема</button>
            </div>}
        </>}
        {source('wide')}
        <Toggle label="Декоративное изображение" checked={args.decorative} change={decorative => update({ decorative })} />
        {!args.decorative && <Field label="Альтернативный текст" value={args.alt} aria-invalid={!args.alt.trim()} change={alt => update({ alt })} />}
        {adaptive && <Toggle label="Разные изображения по ширине" checked={args.responsive} change={responsive => update({ responsive })} />}
        {adaptive && args.responsive && <>
            <small>Основное фото используется для широкого экрана. Пустые поля наследуют ближайший больший размер.</small>
            {validLayoutKeys.slice(0, -1).map(source)}
        </>}
    </Section>;
}

function Corner({ label, value, change }) {
    return <div role="group" aria-label={label}>{label}
        <div className="cb-corners">{Object.entries(corners).map(([key, title]) =>
            <button key={key} aria-pressed={key === value} onClick={() => change(key)}>{title}</button>)}</div>
    </div>;
}

export function Visual(props) {
    const { args, update, tag } = props;
    const parent = tag === 'coral-image' ? 'Изображение' : tag === 'coral-main-banner' ? 'Баннер' : 'Карточка';
    const [index, select] = useState(0);
    const item = args.badges[index];
    const Editor = item?.kind === 'feature' ? Card : Tag;
    const change = (i, patch) => update({ badges: args.badges.map((row, j) => i === j ? { ...row, ...patch } : row) });
    return <NestedEditor parent={parent} title={Editor === Card ? 'Характеристика' : 'Метка'}
        form={item && <Editor nested args={item[item.kind]} update={patch => change(index, {
            [item.kind]: { ...item[item.kind], ...patch },
        })} />}>
        {open => <VisualFields {...props} parent={parent} editBadge={i =>
            open(args.badges[i].kind === 'tag' ? 'Настроить метку' : 'Настроить характеристику', () => select(i))
        } changeBadge={change} />}
    </NestedEditor>;
}

function Badges({ args, update, changeBadge, editBadge }) {
    return <Section title="Элементы на фото" count={args.badges.length}>
        <SortableList items={args.badges} noun="элемент" empty="Можно добавить метки и характеристики."
            title={row => row.kind === 'tag' ? row.tag.text || 'Метка' : row.feature.body.answer || 'Характеристика'}
            change={badges => update({ badges })}
            create={row => row ?? { kind: 'tag', tag: { text: 'Всё включено' }, feature: {
                body: { answer: 'Первая береговая линия' }, graphic: { icon: 'ui--seawaves--regular' },
            } }}>
            {(row, i) => <>
                <Select label="Тип элемента" value={row.kind} options={['tag', 'feature']}
                    labels={{ tag: 'Метка', feature: 'Характеристика' }} change={kind => changeBadge(i, { kind })} />
                {editBadge(i)}
            </>}
        </SortableList>
        {!!args.badges.length && <Corner label="Положение элементов" value={args.position} change={position => update({ position })} />}
    </Section>;
}

function Layout({ args, update }) {
    const fraction = fractionOf(args);
    return <Section title="Оформление">
        <Select label="Вариант" options={['plain', 'vivid']} labels={{ plain: 'Обычный', vivid: 'Акцентный' }}
            value={args.trait} change={trait => update({ trait })} />
        <Select label="Расположение изображения" options={['normal', 'alt']} labels={{ normal: 'Слева', alt: 'Справа' }}
            value={args.layout} change={layout => update({ layout })} />
        <Select label="Ширина текстовой части" options={['', '1/3', '2/5', '1/2', 'custom']}
            labels={{ '': 'Автоматически', custom: 'Своя дробь' }} value={args.fraction} change={fraction => update({ fraction })} />
        {args.fraction === 'custom' && <Field label="Доля текста" placeholder="2/5" value={args.custom} change={custom => update({ custom })} />}
        {fraction && <div className="cb-fraction" style={{ flexDirection: args.layout === 'alt' ? 'row-reverse' : 'row' }}>
            <span>Фото</span><span style={{ width: fraction * 100 + '%' }}>Текст</span></div>}
        <Toggle label="Автоматическая высота" checked={args.autoHeight} change={autoHeight => update({ autoHeight })} />
    </Section>;
}

function Typography({ args, update }) {
    return <Section title="Типографика">
        <Select label="Насыщенность заголовка" options={['300', '400', '500', '600', '700', '800']}
            value={args.weight} change={weight => update({ weight })} />
        <small>Ширина в символах. Оставьте поле пустым для автоматической ширины или задайте до пяти значений через /.</small>
        {args.variant !== 'nlp' && args.preface.trim() && <Field label="Ширина надзаголовка" value={args.prefaceWidth} change={prefaceWidth => update({ prefaceWidth })} />}
        <Field label="Ширина заголовка" value={args.lineWidth} change={lineWidth => update({ lineWidth })} />
        {args.body.answer.trim() && <Field label="Ширина подзаголовка" value={args.sublineWidth} change={sublineWidth => update({ sublineWidth })} />}
    </Section>;
}

function VisualFields({ tag, args, update, parent, changeBadge, editBadge }) {
    const image = tag === 'coral-image';
    const banner = tag === 'coral-main-banner';
    const error = visualError(args, tag);
    const fields = <>
        {banner && <Section title="Баннер">
            <Select label="Вариант" options={['default', 'nlp']} labels={{ default: 'Стандартный', nlp: 'NLP' }}
                value={args.variant} change={variant => update({ variant })} />
        </Section>}
        <Photos args={args} update={update} banner={banner} image={image} />
        {error && <div role="status">{error}</div>}
        {args.variant !== 'nlp' && <Section title="Геометка">
            <Toggle label="Показывать геометку" checked={args.showPlace} change={showPlace => update({ showPlace })} />
            {args.showPlace && <Field label="Название места" value={args.location} change={location => update({ location })} />}
            {args.showPlace && !banner && <Corner label="Положение геометки" value={args.place} change={place => update({ place })} />}
        </Section>}
        {!banner && <Badges args={args} update={update} changeBadge={changeBadge} editBadge={editBadge} />}
        {!image && !banner && <Layout args={args} update={update} />}
        {banner && <Typography args={args} update={update} />}
    </>;
    return image ? <>{fields}<Markup wrapSection={args.wrapSection} update={update} /></>
        : <Actions owner={parent} banner={banner} args={args} update={update}>{fields}</Actions>;
}
