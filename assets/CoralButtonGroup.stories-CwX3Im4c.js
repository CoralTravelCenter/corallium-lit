import{s as R}from"./iframe-KJbaTiqL.js";import{c as _,r as h,a as V}from"./component-DZJYgplx.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-BMigyZmU.js";R();const{expect:o}=__STORYBOOK_MODULE_TEST__,P={id:"coral-button-group",title:"Кнопки/Группа кнопок",component:"coral-button-group",tags:["autodocs"],parameters:{docs:_}},a={name:"Группа кнопок",...V("coral-button-group"),render:h,play:async({canvas:i,args:r})=>{const t=i.getByRole("button",{name:"Выбрать тур"}).closest("coral-button-group"),e=t.querySelectorAll("coral-button");await t.updateComplete;for(const n of e)await n.updateComplete,await o(n.querySelector("button")).toBeVisible(),await o(n.trait||"vivid").toBe(n.primary?r["primary-trait"]:r.trait);await o(i.getByText("Скопировать")).toBeVisible()}},p={...a,name:"Равнозначные действия",parameters:{controls:{...a.parameters.controls,exclude:["primary-trait","Оформление основной кнопки"]},exampleHtml:`<coral-button-group>
    <coral-button><button type="button">Выбрать тур</button></coral-button>
    <coral-button><button type="button">Выбрать отель</button></coral-button>
</coral-button-group>`}},s={tags:["!dev"],...a,name:"Кнопки с иконками",parameters:{...a.parameters,exampleHtml:`<coral-button-group>
    <coral-button primary icon-suffix="ui--rightarrow--regular"><button type="button">Выбрать тур</button></coral-button>
    <coral-button icon-prefix="ui--map--solid"><button type="button">На карте</button></coral-button>
</coral-button-group>`}},l={tags:["!dev"],...a,name:"Адаптивный размер",args:{...a.args,size:"small / medium / large"}},c={tags:["!dev"],...a,name:"Приоритет оформления группы",args:{...a.args,"primary-trait":""},argTypes:{...a.argTypes,"primary-trait":{...a.argTypes["primary-trait"],options:["",...a.argTypes["primary-trait"].options],control:{type:"select",labels:{"":"Без атрибута (vivid)"}}}},parameters:{...a.parameters,exampleHtml:`<coral-button-group>
    <coral-button primary trait="inline"><button type="button">Забронировать</button></coral-button>
    <coral-button trait="pale"><button type="button">Изменить даты</button></coral-button>
</coral-button-group>`},play:async({canvas:i,args:r})=>{const m=i.getByRole("button",{name:"Забронировать"}),t=m.closest("coral-button"),e=t.closest("coral-button-group"),n=i.getByRole("button",{name:"Изменить даты"}).closest("coral-button");if(await Promise.all([t.updateComplete,n.updateComplete]),await o(m).toBeVisible(),await o(i.getByText("Скопировать")).toBeVisible(),await o(n).toHaveAttribute("trait",r.trait),r["primary-trait"]){await o(t).toHaveAttribute("trait",r["primary-trait"]);return}await o(t).not.toHaveAttribute("trait"),e.setAttribute("primary-trait","pale"),await e.updateComplete,await t.updateComplete,await o(t).toHaveAttribute("trait","pale"),t.primary=!1,await t.updateComplete,await o(t).toHaveAttribute("trait",r.trait),t.primary=!0,e.removeAttribute("primary-trait"),await e.updateComplete,await t.updateComplete,await o(t).not.toHaveAttribute("trait");const u=document.createElement("coral-button-group");u.primaryTrait="inline",e.after(u),u.append(t),await t.updateComplete,await o(t).toHaveAttribute("trait","inline"),e.prepend(t),u.remove(),await t.updateComplete,await o(t).not.toHaveAttribute("trait")}},D=["Example","EqualActions","WithIcons","ResponsiveSize","TraitPriority"];var b,g,y;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
}`,...(y=(g=a.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};var d,w,x;p.parameters={...p.parameters,docs:{...(d=p.parameters)==null?void 0:d.docs,source:{originalSource:`{
    ...Example,
    name: 'Равнозначные действия',
    parameters: {
        controls: { ...Example.parameters.controls, exclude: ['primary-trait', 'Оформление основной кнопки'] },
        exampleHtml: \`<coral-button-group>
    <coral-button><button type="button">Выбрать тур</button></coral-button>
    <coral-button><button type="button">Выбрать отель</button></coral-button>
</coral-button-group>\`,
    },
}`,...(x=(w=p.parameters)==null?void 0:w.docs)==null?void 0:x.source}}};var v,C,A;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(A=(C=s.parameters)==null?void 0:C.docs)==null?void 0:A.source}}};var B,H,E;l.parameters={...l.parameters,docs:{...(B=l.parameters)==null?void 0:B.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Адаптивный размер',
    args: { ...Example.args, size: 'small / medium / large' },
}`,...(E=(H=l.parameters)==null?void 0:H.docs)==null?void 0:E.source}}};var f,T,S;c.parameters={...c.parameters,docs:{...(f=c.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(S=(T=c.parameters)==null?void 0:T.docs)==null?void 0:S.source}}};export{p as EqualActions,a as Example,l as ResponsiveSize,c as TraitPriority,s as WithIcons,D as __namedExportsOrder,P as default};
