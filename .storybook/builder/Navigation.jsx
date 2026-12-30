import React, { useState } from 'react';
import { ButtonDimensions } from './Button.jsx';
import { Field, Markup, Section, Select, Toggle } from './Fields.jsx';
import { IconPicker } from './IconPicker.jsx';
import { SortableList } from './SortableList.jsx';
import { anchorFor, blockDefaults, blockNames, itemError, navigationError } from './navigation.js';

const key = () => crypto.randomUUID();
const copyBlock = block => ({ ...structuredClone(block), uid: key() });

function Blocks({ blocks, change, registry }) {
    const [kind, choose] = useState('intro');
    return <>
        <Select label="Тип нового блока" options={Object.keys(blockNames)} labels={blockNames} value={kind} change={choose} />
        <SortableList items={blocks} change={change} noun="блок" title={block => blockNames[block.kind]}
            empty="Блоков пока нет" create={block => block ? copyBlock(block) : {
                uid: key(), kind, args: { ...blockDefaults(kind), wrapSection: false },
            }}>
            {({ kind, args }, i, expanded) => {
                if (!expanded) return null;
                const { Form } = registry['coral-' + kind + '--builder'];
                return <Form args={args} update={patch => change(blocks.map((block, index) =>
                    index === i ? { ...block, args: { ...args, ...patch } } : block))} />;
            }}
        </SortableList>
    </>;
}

function Navigation({ args, update, tabs, registry }) {
    const { items, editing } = args;
    const noun = tabs ? 'вкладку' : 'раздел';
    const error = navigationError(args, tabs);
    function create(source) {
        const name = source?.name ?? (tabs ? 'Новая вкладка' : 'Новый раздел');
        return {
            disabled: false, 'icon-prefix': '', 'icon-suffix': '', ...source, name, uid: key(),
            manual: source?.manual ?? false, anchor: anchorFor(source?.manual ? source.anchor : name, items),
            blocks: source ? source.blocks.map(copyBlock) : [],
        };
    }
    return <>
        <Section title="Навигация">
            <Field label="Метка доступности" value={args.label} change={label => update({ label })} />
            {!tabs && <Toggle label="Включить разделы в HTML" checked={args.sections} change={sections => update({ sections })} />}
            {!tabs && !args.sections && <small>Разделы видны только в примере. Черновики сохранены.</small>}
            <ButtonDimensions args={args} update={update} />
        </Section>
        <Section title={tabs ? 'Вкладки' : 'Разделы'} count={items.length}>
            {error && !items.some(item => item.uid === editing && itemError(item, args, tabs)) && <div role="alert">{error}</div>}
            {!tabs && args.sections && items.some(item => !item.blocks.length) &&
                <small role="status">Пустые разделы — {items.filter(item => !item.blocks.length).map(item => item.name).join(', ')}</small>}
            <SortableList items={items} editingId={editing} noun={noun} title={item => item.name || 'Без названия'} create={create}
                onEdit={item => update({ editing: item?.uid ?? '' })}
                change={(items, selected) => update({ items, editing: selected === undefined ? editing : selected?.uid ?? '' })}>
                {(item, i, expanded) => {
                    if (!expanded) return null;
                    const patch = changes => update({ items: items.map((row, index) => index === i ? { ...row, ...changes } : row) });
                    const issue = itemError(item, args, tabs);
                    return <>
                        <Field label="Название" value={item.name} change={name => patch({
                            name, anchor: item.manual ? item.anchor : anchorFor(name, items.filter(row => row !== item)),
                        })} />
                        {tabs ? <Toggle label="Отключена" checked={item.disabled} change={disabled => patch({ disabled })} />
                            : <Field label="Якорь без #" value={item.anchor} change={anchor => patch({ anchor, manual: true })} />}
                        {issue && <div role="alert">{issue}</div>}
                        {['icon-prefix', 'icon-suffix'].map((attr, index) => <IconPicker key={attr} optional
                            label={index ? 'Иконка справа' : 'Иконка слева'} value={item[attr]} change={value => patch({ [attr]: value })} />)}
                        {tabs && item.disabled && <small>Вкладка включена только для просмотра содержимого.</small>}
                        {(tabs || args.sections) && <Section title="Содержимое" count={item.blocks.length}>
                            <Blocks blocks={item.blocks} registry={registry} change={blocks => patch({ blocks })} />
                        </Section>}
                    </>;
                }}
            </SortableList>
        </Section>
        <Markup wrapSection={args.wrapSection} update={update} />
    </>;
}

export function navigationBuilder(tabs, registry) {
    return {
        storageKey: 'coral.builder.' + (tabs ? 'tabs' : 'page-nav') + '.v1',
        session: true,
        Form: props => <Navigation {...props} tabs={tabs} registry={registry} />,
        normalize(args) {
            if (!Array.isArray(args.items) || typeof args.label !== 'string') return;
            const items = [];
            for (const item of args.items) {
                if (!item?.uid || !Array.isArray(item.blocks) || typeof item.name !== 'string' || typeof item.anchor !== 'string') return;
                const blocks = [];
                for (const block of item.blocks) {
                    if (!block?.args || !Object.hasOwn(blockNames, block.kind)) return;
                    const model = registry['coral-' + block.kind + '--builder'].normalize(block.args);
                    if (!model) return;
                    blocks.push({ ...block, args: model });
                }
                items.push({ ...item, blocks });
            }
            return { ...args, items };
        },
    };
}
