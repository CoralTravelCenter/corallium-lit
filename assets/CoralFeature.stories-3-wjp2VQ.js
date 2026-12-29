import{s as T}from"./iframe-CZC9CbEK.js";import{c as _,r as k,a as H,t as A}from"./component-C-0VcvJA.js";import{e as I,b as V,c as L}from"./builder-CN_-9P7O.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-ozOw6uVa.js";import"./accordion-DIWaWXth.js";T();const{expect:a}=__STORYBOOK_MODULE_TEST__,R={id:"coral-feature",title:"Иконки и метки/Характеристика",component:"coral-feature",tags:["autodocs"],parameters:{docs:_}},n={name:"Характеристика",...H("coral-feature",{description:"До моря пять минут пешком",symbol:["ui--seawaves--regular","ui--map--solid","ui--check--regular","ui--sunlight--regular"]}),render:k,play:async({canvasElement:r,canvas:e,args:t,globals:s})=>{t=A(t,s);const o=r.querySelector("coral-feature");await o.updateComplete,await a(o).toBeVisible(),await a(o.variant).toBe(t.variant),await a(o.querySelector("p").textContent).toBe(t.description),await a(o.querySelector("coral-icon")).toHaveAttribute("icon",t.symbol),await a(e.getByText("Скопировать")).toBeVisible()}},c={name:"Конструктор",parameters:V,args:{variant:n.args.variant,body:{answer:n.args.description},showIcon:!0,wrapSection:!0,graphic:{icon:n.args.symbol,source:"catalog",shape:"pill","back-color":"transparent","fore-color":"currentColor"}},render:I,play:async r=>{var t;const e=await L(r);e&&(await a(e.variant).toBe(r.args.variant),await a(!!e.querySelector("coral-icon")).toBe(r.args.showIcon),await a(e.querySelector((t=r.args.body.lists)!=null&&t.some(Boolean)?"li":"p")).toBeInTheDocument())}},l={tags:["!dev"],...n,name:"Без подложки",args:{...n.args,variant:"plain",symbol:"ui--map--solid",description:"До центра Сочи 2 км"}},p=H("coral-feature"),i={name:"Характеристики отеля",...p,parameters:{...p.parameters,exampleHtml:`<div style="display: flex; flex-wrap: wrap; gap: 12px">
    <coral-feature>
        <coral-icon slot="icon" icon="ui--seawaves--regular" back-color="transparent" fore-color="currentColor" aria-hidden="true"></coral-icon>
        <p>Пляж в 200 м от отеля</p>
    </coral-feature>
    <coral-feature>
        <coral-icon slot="icon" icon="ui--sunlight--regular" back-color="transparent" fore-color="currentColor" aria-hidden="true"></coral-icon>
        <p>Открытый бассейн с подогревом</p>
    </coral-feature>
    <coral-feature>
        <coral-icon slot="icon" icon="ui--check--regular" back-color="transparent" fore-color="currentColor" aria-hidden="true"></coral-icon>
        <p>Завтрак входит в стоимость</p>
    </coral-feature>
</div>`},render:k,play:async({canvasElement:r,args:e,globals:t})=>{e=A(e,t);const s=r.querySelectorAll("coral-feature");await a(s).toHaveLength(3);for(const o of s)await o.updateComplete,await a(o.querySelector("p")).toBeVisible(),await a(o.variant).toBe(e.variant)}},u={...c,tags:["!dev"],name:"Список включённых услуг",args:{...c.args,body:{answer:`Завтрак
Трансфер`,lists:["ul","ul"]}},play:async r=>{await c.play(r);const e=r.canvasElement.querySelectorAll("ul > li");await a(e).toHaveLength(2),await a(e[1]).toHaveTextContent("Трансфер"),await a(e[1]).toBeVisible()}},U=["Example","Builder","Plain","Hotel","IncludedList"];var m,d,g;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`{
    name: 'Характеристика',
    ...controlsFor('coral-feature', {
        description: 'До моря пять минут пешком',
        symbol: ['ui--seawaves--regular', 'ui--map--solid', 'ui--check--regular', 'ui--sunlight--regular'],
    }),
    render: renderComponent,
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const feature = canvasElement.querySelector('coral-feature');
        await feature.updateComplete;
        await expect(feature).toBeVisible();
        await expect(feature.variant).toBe(args.variant);
        await expect(feature.querySelector('p').textContent).toBe(args.description);
        await expect(feature.querySelector('coral-icon')).toHaveAttribute('icon', args.symbol);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(g=(d=n.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};var y,f,w;c.parameters={...c.parameters,docs:{...(y=c.parameters)==null?void 0:y.docs,source:{originalSource:`{
    name: 'Конструктор',
    parameters: builderParameters,
    args: {
        variant: Example.args.variant,
        body: { answer: Example.args.description }, showIcon: true, wrapSection: true,
        graphic: {
            icon: Example.args.symbol, source: 'catalog', shape: 'pill', 'back-color': 'transparent', 'fore-color': 'currentColor',
        },
    },
    render: renderCard,
    play: async context => {
        const element = await checkBuilder(context);
        if (!element) return;
        await expect(element.variant).toBe(context.args.variant);
        await expect(Boolean(element.querySelector('coral-icon'))).toBe(context.args.showIcon);
        await expect(element.querySelector(context.args.body.lists?.some(Boolean) ? 'li' : 'p')).toBeInTheDocument();
    },
}`,...(w=(f=c.parameters)==null?void 0:f.docs)==null?void 0:w.source}}};var v,x,b;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Без подложки',
    args: { ...Example.args, variant: 'plain', symbol: 'ui--map--solid', description: 'До центра Сочи 2 км' },
}`,...(b=(x=l.parameters)==null?void 0:x.docs)==null?void 0:b.source}}};var B,h,C;i.parameters={...i.parameters,docs:{...(B=i.parameters)==null?void 0:B.docs,source:{originalSource:`{
    name: 'Характеристики отеля',
    ...groupControls,
    parameters: {
        ...groupControls.parameters,
        exampleHtml: \`<div style="display: flex; flex-wrap: wrap; gap: 12px">
    <coral-feature>
        <coral-icon slot="icon" icon="ui--seawaves--regular" back-color="transparent" fore-color="currentColor" aria-hidden="true"></coral-icon>
        <p>Пляж в 200 м от отеля</p>
    </coral-feature>
    <coral-feature>
        <coral-icon slot="icon" icon="ui--sunlight--regular" back-color="transparent" fore-color="currentColor" aria-hidden="true"></coral-icon>
        <p>Открытый бассейн с подогревом</p>
    </coral-feature>
    <coral-feature>
        <coral-icon slot="icon" icon="ui--check--regular" back-color="transparent" fore-color="currentColor" aria-hidden="true"></coral-icon>
        <p>Завтрак входит в стоимость</p>
    </coral-feature>
</div>\`,
    },
    render: renderComponent,
    play: async ({ canvasElement, args, globals }) => {
        args = typographyArgs(args, globals);
        const features = canvasElement.querySelectorAll('coral-feature');
        await expect(features).toHaveLength(3);
        for (const feature of features) {
            await feature.updateComplete;
            await expect(feature.querySelector('p')).toBeVisible();
            await expect(feature.variant).toBe(args.variant);
        }
    },
}`,...(C=(h=i.parameters)==null?void 0:h.docs)==null?void 0:C.source}}};var S,q,E;u.parameters={...u.parameters,docs:{...(S=u.parameters)==null?void 0:S.docs,source:{originalSource:`{
    ...Builder,
    tags: ['!dev'],
    name: 'Список включённых услуг',
    args: { ...Builder.args, body: { answer: 'Завтрак\\nТрансфер', lists: ['ul', 'ul'] } },
    play: async context => {
        await Builder.play(context);
        const items = context.canvasElement.querySelectorAll('ul > li');
        await expect(items).toHaveLength(2);
        await expect(items[1]).toHaveTextContent('Трансфер');
        await expect(items[1]).toBeVisible();
    },
}`,...(E=(q=u.parameters)==null?void 0:q.docs)==null?void 0:E.source}}};export{c as Builder,n as Example,i as Hotel,u as IncludedList,l as Plain,U as __namedExportsOrder,R as default};
