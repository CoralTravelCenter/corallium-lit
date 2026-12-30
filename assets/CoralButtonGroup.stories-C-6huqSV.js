import{s as k}from"./iframe-C8I8eIYv.js";import{a as D,d as F,e as d,b as I}from"./builder-utZFT-h1.js";import{c as W,r as K,a as L}from"./component-CjrexAI5.js";import"./preload-helper-Dp1pzeXC.js";import"./accordion-DIWaWXth.js";import"./blocks-DIi7CcvB.js";k();const{expect:a}=__STORYBOOK_MODULE_TEST__,Q={id:"coral-button-group",title:"Кнопки/Группа кнопок",component:"coral-button-group",tags:["autodocs"],parameters:{docs:W}},e={name:"Группа кнопок",...L("coral-button-group"),render:K,play:async({canvas:i,args:o})=>{const t=i.getByRole("button",{name:"Выбрать тур"}).closest("coral-button-group"),r=t.querySelectorAll("coral-button");await t.updateComplete;for(const n of r)await n.updateComplete,await a(n.querySelector("button")).toBeVisible(),await a(n.trait||"vivid").toBe(n.primary?o["primary-trait"]:o.trait);await a(i.getByText("Скопировать")).toBeVisible()}},s={...e,name:"Равнозначные действия",parameters:{controls:{...e.parameters.controls,exclude:["primary-trait","Оформление основной кнопки"]},exampleHtml:`<coral-button-group>
    <coral-button><button type="button">Выбрать тур</button></coral-button>
    <coral-button><button type="button">Выбрать отель</button></coral-button>
</coral-button-group>`}},l={tags:["!dev"],...e,name:"Кнопки с иконками",parameters:{...e.parameters,exampleHtml:`<coral-button-group>
    <coral-button primary icon-suffix="ui--rightarrow--regular"><button type="button">Выбрать тур</button></coral-button>
    <coral-button icon-prefix="ui--map--solid"><button type="button">На карте</button></coral-button>
</coral-button-group>`}},c={tags:["!dev"],...e,name:"Адаптивный размер",args:{...e.args,size:"small / medium / large"}},m={tags:["!dev"],...e,name:"Приоритет оформления группы",args:{...e.args,"primary-trait":""},argTypes:{...e.argTypes,"primary-trait":{...e.argTypes["primary-trait"],options:["",...e.argTypes["primary-trait"].options],control:{type:"select",labels:{"":"Без атрибута (vivid)"}}}},parameters:{...e.parameters,exampleHtml:`<coral-button-group>
    <coral-button primary trait="inline"><button type="button">Забронировать</button></coral-button>
    <coral-button trait="pale"><button type="button">Изменить даты</button></coral-button>
</coral-button-group>`},play:async({canvas:i,args:o})=>{const g=i.getByRole("button",{name:"Забронировать"}),t=g.closest("coral-button"),r=t.closest("coral-button-group"),n=i.getByRole("button",{name:"Изменить даты"}).closest("coral-button");if(await Promise.all([t.updateComplete,n.updateComplete]),await a(g).toBeVisible(),await a(i.getByText("Скопировать")).toBeVisible(),await a(n).toHaveAttribute("trait",o.trait),o["primary-trait"]){await a(t).toHaveAttribute("trait",o["primary-trait"]);return}await a(t).not.toHaveAttribute("trait"),r.setAttribute("primary-trait","pale"),await r.updateComplete,await t.updateComplete,await a(t).toHaveAttribute("trait","pale"),t.primary=!1,await t.updateComplete,await a(t).toHaveAttribute("trait",o.trait),t.primary=!0,r.removeAttribute("primary-trait"),await r.updateComplete,await t.updateComplete,await a(t).not.toHaveAttribute("trait");const p=document.createElement("coral-button-group");p.primaryTrait="inline",r.after(p),p.append(t),await t.updateComplete,await a(t).toHaveAttribute("trait","inline"),r.prepend(t),p.remove(),await t.updateComplete,await a(t).not.toHaveAttribute("trait")}},u={name:"Конструктор",parameters:I,args:d,render:F,play:D},b={...u,tags:["!dev"],name:"Индивидуальный размер и форма",args:{...d,shape:"rounded",size:"small / medium / large",items:[d.items[0],{...d.items[1],ownShape:!0,ownSize:!0}]}},X=["Example","EqualActions","WithIcons","ResponsiveSize","TraitPriority","Builder","Overrides"];var y,w,x;e.parameters={...e.parameters,docs:{...(y=e.parameters)==null?void 0:y.docs,source:{originalSource:`{
    name: 'Группа кнопок',
    ...controlsFor('coral-button-group'),
    render: renderComponent,
    play: async ({ canvas, args }) => {
        const action = canvas.getByRole('button', { name: 'Выбрать тур' });
        const group = action.closest('coral-button-group');
        const buttons = group.querySelectorAll('coral-button');
        await group.updateComplete;
        for (const button of buttons) {
            await button.updateComplete;
            await expect(button.querySelector('button')).toBeVisible();
            await expect(button.trait || 'vivid').toBe(button.primary ? args['primary-trait'] : args.trait);
        }
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(x=(w=e.parameters)==null?void 0:w.docs)==null?void 0:x.source}}};var v,A,B;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
    ...Example,
    name: 'Равнозначные действия',
    parameters: {
        controls: { ...Example.parameters.controls, exclude: ['primary-trait', 'Оформление основной кнопки'] },
        exampleHtml: \`<coral-button-group>
    <coral-button><button type="button">Выбрать тур</button></coral-button>
    <coral-button><button type="button">Выбрать отель</button></coral-button>
</coral-button-group>\`,
    },
}`,...(B=(A=s.parameters)==null?void 0:A.docs)==null?void 0:B.source}}};var C,H,E;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Кнопки с иконками',
    parameters: {
        ...Example.parameters,
        exampleHtml: \`<coral-button-group>
    <coral-button primary icon-suffix="ui--rightarrow--regular"><button type="button">Выбрать тур</button></coral-button>
    <coral-button icon-prefix="ui--map--solid"><button type="button">На карте</button></coral-button>
</coral-button-group>\`,
    },
}`,...(E=(H=l.parameters)==null?void 0:H.docs)==null?void 0:E.source}}};var f,S,T;c.parameters={...c.parameters,docs:{...(f=c.parameters)==null?void 0:f.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Адаптивный размер',
    args: { ...Example.args, size: 'small / medium / large' },
}`,...(T=(S=c.parameters)==null?void 0:S.docs)==null?void 0:T.source}}};var h,G,R;m.parameters={...m.parameters,docs:{...(h=m.parameters)==null?void 0:h.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Приоритет оформления группы',
    args: { ...Example.args, 'primary-trait': '' },
    argTypes: {
        ...Example.argTypes,
        'primary-trait': {
            ...Example.argTypes['primary-trait'],
            options: ['', ...Example.argTypes['primary-trait'].options],
            control: { type: 'select', labels: { '': 'Без атрибута (vivid)' } },
        },
    },
    parameters: {
        ...Example.parameters,
        exampleHtml: \`<coral-button-group>
    <coral-button primary trait="inline"><button type="button">Забронировать</button></coral-button>
    <coral-button trait="pale"><button type="button">Изменить даты</button></coral-button>
</coral-button-group>\`,
    },
    play: async ({ canvas, args }) => {
        const action = canvas.getByRole('button', { name: 'Забронировать' });
        const button = action.closest('coral-button');
        const group = button.closest('coral-button-group');
        const other = canvas.getByRole('button', { name: 'Изменить даты' }).closest('coral-button');
        await Promise.all([button.updateComplete, other.updateComplete]);
        await expect(action).toBeVisible();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
        await expect(other).toHaveAttribute('trait', args.trait);
        if (args['primary-trait']) {
            await expect(button).toHaveAttribute('trait', args['primary-trait']);
            return;
        }
        await expect(button).not.toHaveAttribute('trait');

        group.setAttribute('primary-trait', 'pale');
        await group.updateComplete;
        await button.updateComplete;
        await expect(button).toHaveAttribute('trait', 'pale');
        button.primary = false;
        await button.updateComplete;
        await expect(button).toHaveAttribute('trait', args.trait);

        button.primary = true;
        group.removeAttribute('primary-trait');
        await group.updateComplete;
        await button.updateComplete;
        await expect(button).not.toHaveAttribute('trait');

        const secondGroup = document.createElement('coral-button-group');
        secondGroup.primaryTrait = 'inline';
        group.after(secondGroup);
        secondGroup.append(button);
        await button.updateComplete;
        await expect(button).toHaveAttribute('trait', 'inline');
        group.prepend(button);
        secondGroup.remove();
        await button.updateComplete;
        await expect(button).not.toHaveAttribute('trait');
    },
}`,...(R=(G=m.parameters)==null?void 0:G.docs)==null?void 0:R.source}}};var _,z,V;u.parameters={...u.parameters,docs:{...(_=u.parameters)==null?void 0:_.docs,source:{originalSource:`{
    name: 'Конструктор',
    parameters: builderParameters,
    args: exampleGroup,
    render: renderActions,
    play: checkActions,
}`,...(V=(z=u.parameters)==null?void 0:z.docs)==null?void 0:V.source}}};var O,q,P;b.parameters={...b.parameters,docs:{...(O=b.parameters)==null?void 0:O.docs,source:{originalSource:`{
    ...Builder,
    tags: ['!dev'],
    name: 'Индивидуальный размер и форма',
    args: {
        ...exampleGroup, shape: 'rounded', size: 'small / medium / large',
        items: [exampleGroup.items[0], { ...exampleGroup.items[1], ownShape: true, ownSize: true }],
    },
}`,...(P=(q=b.parameters)==null?void 0:q.docs)==null?void 0:P.source}}};export{u as Builder,s as EqualActions,e as Example,b as Overrides,c as ResponsiveSize,m as TraitPriority,l as WithIcons,X as __namedExportsOrder,Q as default};
