import{s as O}from"./iframe-wlBBHLeI.js";import{c as D,r as T,a as I,t as V}from"./component-C8SQkIPK.js";import{e as P,b as L,c as F}from"./builder-C2mpu03k.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-Bdv5RMOH.js";import"./accordion-CQIgBEUo.js";O();const{expect:e}=__STORYBOOK_MODULE_TEST__,j={id:"coral-benefit",title:"Иконки и метки/Преимущество",component:"coral-benefit",tags:["autodocs"],parameters:{docs:D}},a={name:"Преимущество",...I("coral-benefit",{heading:"Всё для семейного отдыха",description:"Детский клуб, бассейн и удобный выход на пляж.",symbol:["ui--check--regular","ui--seawaves--regular","ui--calendar--regular","ui--map--solid"]}),render:T,play:async({canvasElement:o,canvas:t,args:n,globals:i})=>{n=V(n,i);const r=o.querySelector("coral-benefit");await r.updateComplete,await e(r).toBeVisible(),await e(r.variant).toBe(n.variant),await e(r.layout).toBe(n.layout),await e(r.querySelector("h3").textContent).toBe(n.heading),await e(r.querySelector("p").textContent).toBe(n.description),await e(r.querySelector("coral-icon")).toHaveAttribute("icon",n.symbol),await e(t.getByText("Скопировать")).toBeVisible()}},s={name:"Конструктор",parameters:L,args:{variant:a.args.variant,heading:a.args.heading,layout:a.args.layout,body:{answer:a.args.description},showIcon:!0,wrapSection:!0,graphic:{icon:a.args.symbol,source:"catalog",shape:"pill"}},render:P,play:async o=>{const t=await F(o);t&&(await e(t.variant).toBe(o.args.variant),await e(!!t.querySelector("coral-icon")).toBe(o.args.showIcon),await e(t.querySelector("p")).toBeInTheDocument(),await e(t.layout).toBe(o.args.layout))}},c={tags:["!dev"],...a,name:"Акцентная подложка",args:{...a.args,variant:"accent",symbol:"ui--calendar--regular",heading:"Поздний выезд",description:"В день отъезда номер остаётся за вами до 18:00."}},l={tags:["!dev"],...a,name:"Нейтральная подложка",args:{...a.args,variant:"white",symbol:"ui--seawaves--regular",heading:"Собственный пляж",description:"Шезлонги, зонтики и полотенца для гостей отеля бесплатны."}},p={tags:["!dev"],...a,name:"Иконка рядом с заголовком",args:{...a.args,layout:"header"}},d=I("coral-benefit"),u={name:"Преимущества тура",...d,parameters:{...d.parameters,exampleHtml:`<div style="display: grid; gap: 16px">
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
</div>`},render:T,play:async({canvasElement:o,args:t,globals:n})=>{t=V(t,n);const i=o.querySelectorAll("coral-benefit");await e(i).toHaveLength(2);for(const r of i)await r.updateComplete,await e(r.querySelector("h3")).toBeVisible(),await e(r.variant).toBe(t.variant),await e(r.layout).toBe(t.layout)}},z=["Example","Builder","Accent","White","Header","Package"];var m,g,y;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(y=(g=a.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};var b,h,w;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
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
        await expect(element.querySelector('p')).toBeInTheDocument();
        await expect(element.layout).toBe(context.args.layout);
    },
}`,...(w=(h=s.parameters)==null?void 0:h.docs)==null?void 0:w.source}}};var f,v,x;c.parameters={...c.parameters,docs:{...(f=c.parameters)==null?void 0:f.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Акцентная подложка',
    args: {
        ...Example.args, variant: 'accent', symbol: 'ui--calendar--regular',
        heading: 'Поздний выезд', description: 'В день отъезда номер остаётся за вами до 18:00.',
    },
}`,...(x=(v=c.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var B,S,E;l.parameters={...l.parameters,docs:{...(B=l.parameters)==null?void 0:B.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Нейтральная подложка',
    args: {
        ...Example.args, variant: 'white', symbol: 'ui--seawaves--regular',
        heading: 'Собственный пляж', description: 'Шезлонги, зонтики и полотенца для гостей отеля бесплатны.',
    },
}`,...(E=(S=l.parameters)==null?void 0:S.docs)==null?void 0:E.source}}};var C,q,A;p.parameters={...p.parameters,docs:{...(C=p.parameters)==null?void 0:C.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Иконка рядом с заголовком',
    args: { ...Example.args, layout: 'header' },
}`,...(A=(q=p.parameters)==null?void 0:q.docs)==null?void 0:A.source}}};var _,k,H;u.parameters={...u.parameters,docs:{...(_=u.parameters)==null?void 0:_.docs,source:{originalSource:`{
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
}`,...(H=(k=u.parameters)==null?void 0:k.docs)==null?void 0:H.source}}};export{c as Accent,s as Builder,a as Example,p as Header,u as Package,l as White,z as __namedExportsOrder,j as default};
