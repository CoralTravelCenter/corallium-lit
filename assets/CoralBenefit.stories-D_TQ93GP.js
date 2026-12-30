import{s as F}from"./iframe-wPs_igDk.js";import{c as W,r as O,a as D,t as P}from"./component-BaXitkrN.js";import{h as K,b as M,c as R}from"./builder-DYw0_y5H.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-DYhHUdYE.js";import"./accordion-DIWaWXth.js";F();const{expect:e}=__STORYBOOK_MODULE_TEST__,N={id:"coral-benefit",title:"Иконки и метки/Преимущество",component:"coral-benefit",tags:["autodocs"],parameters:{docs:W}},t={name:"Преимущество",...D("coral-benefit",{heading:"Всё для семейного отдыха",description:"Детский клуб, бассейн и удобный выход на пляж.",symbol:["ui--check--regular","ui--seawaves--regular","ui--calendar--regular","ui--map--solid"]}),render:O,play:async({canvasElement:r,canvas:a,args:n,globals:s})=>{n=P(n,s);const o=r.querySelector("coral-benefit");await o.updateComplete,await e(o).toBeVisible(),await e(o.variant).toBe(n.variant),await e(o.layout).toBe(n.layout),await e(o.querySelector("h3").textContent).toBe(n.heading),await e(o.querySelector("p").textContent).toBe(n.description),await e(o.querySelector("coral-icon")).toHaveAttribute("icon",n.symbol),await e(a.getByText("Скопировать")).toBeVisible()}},i={name:"Конструктор",parameters:M,args:{variant:t.args.variant,heading:t.args.heading,layout:t.args.layout,body:{answer:t.args.description},showIcon:!0,wrapSection:!0,graphic:{icon:t.args.symbol,source:"catalog",shape:"pill"}},render:K,play:async r=>{var n;const a=await R(r);a&&(await e(a.variant).toBe(r.args.variant),await e(!!a.querySelector("coral-icon")).toBe(r.args.showIcon),await e(a.querySelector((n=r.args.body.lists)!=null&&n.some(Boolean)?"li":"p")).toBeInTheDocument(),await e(a.layout).toBe(r.args.layout))}},c={tags:["!dev"],...t,name:"Акцентная подложка",args:{...t.args,variant:"accent",symbol:"ui--calendar--regular",heading:"Поздний выезд",description:"В день отъезда номер остаётся за вами до 18:00."}},l={tags:["!dev"],...t,name:"Нейтральная подложка",args:{...t.args,variant:"white",symbol:"ui--seawaves--regular",heading:"Собственный пляж",description:"Шезлонги, зонтики и полотенца для гостей отеля бесплатны."}},p={tags:["!dev"],...t,name:"Иконка рядом с заголовком",args:{...t.args,layout:"header"}},m=D("coral-benefit"),u={name:"Преимущества тура",...m,parameters:{...m.parameters,exampleHtml:`<div style="display: grid; gap: 16px">
    <coral-benefit>
        <coral-icon slot="icon" icon="ui--map--solid" aria-hidden="true"></coral-icon>
        <h3 slot="headline">Трансфер до отеля</h3>
        <p>Водитель встретит вас в аэропорту и отвезёт прямо в отель.</p>
    </coral-benefit>
    <coral-benefit>
        <coral-icon slot="icon" icon="ui--check--regular" aria-hidden="true"></coral-icon>
        <h3 slot="headline">Экскурсия включена</h3>
        <p>На второй день гид проведёт прогулку по старому городу.</p>
    </coral-benefit>
</div>`},render:O,play:async({canvasElement:r,args:a,globals:n})=>{a=P(a,n);const s=r.querySelectorAll("coral-benefit");await e(s).toHaveLength(2);for(const o of s)await o.updateComplete,await e(o.querySelector("h3")).toBeVisible(),await e(o.variant).toBe(a.variant),await e(o.layout).toBe(a.layout)}},d={...i,tags:["!dev"],name:"Список включённых услуг",args:{...i.args,body:{answer:`Завтрак
Трансфер`,lists:["ul","ul"]}},play:async r=>{await i.play(r);const a=r.canvasElement.querySelectorAll("ul > li");await e(a).toHaveLength(2),await e(a[1]).toHaveTextContent("Трансфер"),await e(a[1]).toBeVisible()}},Q=["Example","Builder","Accent","White","Header","Package","IncludedList"];var g,y,b;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
    name: 'Преимущество',
    ...controlsFor('coral-benefit', {
        heading: 'Всё для семейного отдыха',
        description: 'Детский клуб, бассейн и удобный выход на пляж.',
        symbol: ['ui--check--regular', 'ui--seawaves--regular', 'ui--calendar--regular', 'ui--map--solid'],
    }),
    render: renderComponent,
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const benefit = canvasElement.querySelector('coral-benefit');
        await benefit.updateComplete;
        await expect(benefit).toBeVisible();
        await expect(benefit.variant).toBe(args.variant);
        await expect(benefit.layout).toBe(args.layout);
        await expect(benefit.querySelector('h3').textContent).toBe(args.heading);
        await expect(benefit.querySelector('p').textContent).toBe(args.description);
        await expect(benefit.querySelector('coral-icon')).toHaveAttribute('icon', args.symbol);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(b=(y=t.parameters)==null?void 0:y.docs)==null?void 0:b.source}}};var h,w,v;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
    name: 'Конструктор',
    parameters: builderParameters,
    args: {
        variant: Example.args.variant, heading: Example.args.heading, layout: Example.args.layout,
        body: { answer: Example.args.description }, showIcon: true, wrapSection: true,
        graphic: {
            icon: Example.args.symbol, source: 'catalog', shape: 'pill',
        },
    },
    render: renderCard,
    play: async context => {
        const element = await checkBuilder(context);
        if (!element) return;
        await expect(element.variant).toBe(context.args.variant);
        await expect(Boolean(element.querySelector('coral-icon'))).toBe(context.args.showIcon);
        await expect(element.querySelector(context.args.body.lists?.some(Boolean) ? 'li' : 'p')).toBeInTheDocument();
        await expect(element.layout).toBe(context.args.layout);
    },
}`,...(v=(w=i.parameters)==null?void 0:w.docs)==null?void 0:v.source}}};var x,f,B;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Акцентная подложка',
    args: {
        ...Example.args, variant: 'accent', symbol: 'ui--calendar--regular',
        heading: 'Поздний выезд', description: 'В день отъезда номер остаётся за вами до 18:00.',
    },
}`,...(B=(f=c.parameters)==null?void 0:f.docs)==null?void 0:B.source}}};var S,E,C;l.parameters={...l.parameters,docs:{...(S=l.parameters)==null?void 0:S.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Нейтральная подложка',
    args: {
        ...Example.args, variant: 'white', symbol: 'ui--seawaves--regular',
        heading: 'Собственный пляж', description: 'Шезлонги, зонтики и полотенца для гостей отеля бесплатны.',
    },
}`,...(C=(E=l.parameters)==null?void 0:E.docs)==null?void 0:C.source}}};var q,H,A;p.parameters={...p.parameters,docs:{...(q=p.parameters)==null?void 0:q.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Иконка рядом с заголовком',
    args: { ...Example.args, layout: 'header' },
}`,...(A=(H=p.parameters)==null?void 0:H.docs)==null?void 0:A.source}}};var T,_,k;u.parameters={...u.parameters,docs:{...(T=u.parameters)==null?void 0:T.docs,source:{originalSource:`{
    name: 'Преимущества тура',
    ...groupControls,
    parameters: {
        ...groupControls.parameters,
        exampleHtml: \`<div style="display: grid; gap: 16px">
    <coral-benefit>
        <coral-icon slot="icon" icon="ui--map--solid" aria-hidden="true"></coral-icon>
        <h3 slot="headline">Трансфер до отеля</h3>
        <p>Водитель встретит вас в аэропорту и отвезёт прямо в отель.</p>
    </coral-benefit>
    <coral-benefit>
        <coral-icon slot="icon" icon="ui--check--regular" aria-hidden="true"></coral-icon>
        <h3 slot="headline">Экскурсия включена</h3>
        <p>На второй день гид проведёт прогулку по старому городу.</p>
    </coral-benefit>
</div>\`,
    },
    render: renderComponent,
    play: async ({ canvasElement, args, globals }) => {
        args = typographyArgs(args, globals);
        const benefits = canvasElement.querySelectorAll('coral-benefit');
        await expect(benefits).toHaveLength(2);
        for (const benefit of benefits) {
            await benefit.updateComplete;
            await expect(benefit.querySelector('h3')).toBeVisible();
            await expect(benefit.variant).toBe(args.variant);
            await expect(benefit.layout).toBe(args.layout);
        }
    },
}`,...(k=(_=u.parameters)==null?void 0:_.docs)==null?void 0:k.source}}};var I,V,L;d.parameters={...d.parameters,docs:{...(I=d.parameters)==null?void 0:I.docs,source:{originalSource:`{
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
}`,...(L=(V=d.parameters)==null?void 0:V.docs)==null?void 0:L.source}}};export{c as Accent,i as Builder,t as Example,p as Header,d as IncludedList,u as Package,l as White,Q as __namedExportsOrder,N as default};
