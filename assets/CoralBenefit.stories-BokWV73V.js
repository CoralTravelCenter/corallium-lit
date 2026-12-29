import{s as k}from"./iframe-KJbaTiqL.js";import{c as V,r as A,a as _,t as H}from"./component-DZJYgplx.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-BMigyZmU.js";k();const{expect:a}=__STORYBOOK_MODULE_TEST__,F={id:"coral-benefit",title:"Иконки и метки/Преимущество",component:"coral-benefit",tags:["autodocs"],parameters:{docs:V}},t={name:"Преимущество",..._("coral-benefit",{heading:"Всё для семейного отдыха",description:"Детский клуб, бассейн и удобный выход на пляж.",symbol:["ui--check--regular","ui--seawaves--regular","ui--calendar--regular","ui--map--solid"]}),render:A,play:async({canvasElement:p,canvas:r,args:n,globals:o})=>{n=H(n,o);const e=p.querySelector("coral-benefit");await e.updateComplete,await a(e).toBeVisible(),await a(e.variant).toBe(n.variant),await a(e.layout).toBe(n.layout),await a(e.querySelector("h3").textContent).toBe(n.heading),await a(e.querySelector("p").textContent).toBe(n.description),await a(e.querySelector("coral-icon")).toHaveAttribute("icon",n.symbol),await a(r.getByText("Скопировать")).toBeVisible()}},i={tags:["!dev"],...t,name:"Акцентная подложка",args:{...t.args,variant:"accent",symbol:"ui--calendar--regular",heading:"Поздний выезд",description:"В день отъезда номер остаётся за вами до 18:00."}},s={tags:["!dev"],...t,name:"Нейтральная подложка",args:{...t.args,variant:"white",symbol:"ui--seawaves--regular",heading:"Собственный пляж",description:"Шезлонги, зонтики и полотенца для гостей отеля бесплатны."}},c={tags:["!dev"],...t,name:"Иконка рядом с заголовком",args:{...t.args,layout:"header"}},d=_("coral-benefit"),l={name:"Преимущества тура",...d,parameters:{...d.parameters,exampleHtml:`<div style="display: grid; gap: 16px">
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
</div>`},render:A,play:async({canvasElement:p,args:r,globals:n})=>{r=H(r,n);const o=p.querySelectorAll("coral-benefit");await a(o).toHaveLength(2);for(const e of o)await e.updateComplete,await a(e.querySelector("h3")).toBeVisible(),await a(e.variant).toBe(r.variant),await a(e.layout).toBe(r.layout)}},P=["Example","Accent","White","Header","Package"];var u,m,g;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(g=(m=t.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};var b,y,f;i.parameters={...i.parameters,docs:{...(b=i.parameters)==null?void 0:b.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Акцентная подложка',
    args: {
        ...Example.args, variant: 'accent', symbol: 'ui--calendar--regular',
        heading: 'Поздний выезд', description: 'В день отъезда номер остаётся за вами до 18:00.',
    },
}`,...(f=(y=i.parameters)==null?void 0:y.docs)==null?void 0:f.source}}};var h,v,w;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Нейтральная подложка',
    args: {
        ...Example.args, variant: 'white', symbol: 'ui--seawaves--regular',
        heading: 'Собственный пляж', description: 'Шезлонги, зонтики и полотенца для гостей отеля бесплатны.',
    },
}`,...(w=(v=s.parameters)==null?void 0:v.docs)==null?void 0:w.source}}};var x,B,S;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Иконка рядом с заголовком',
    args: { ...Example.args, layout: 'header' },
}`,...(S=(B=c.parameters)==null?void 0:B.docs)==null?void 0:S.source}}};var C,E,q;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
}`,...(q=(E=l.parameters)==null?void 0:E.docs)==null?void 0:q.source}}};export{i as Accent,t as Example,c as Header,l as Package,s as White,P as __namedExportsOrder,F as default};
