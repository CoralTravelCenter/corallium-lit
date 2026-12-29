import{s as C}from"./iframe-C0qRSwuW.js";import{c as B,r as x,a as b,t as h}from"./component-DNqJRoPj.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-Dyw7CV5F.js";C();const{expect:a}=__STORYBOOK_MODULE_TEST__,_={id:"coral-feature",title:"Иконки и метки/Характеристика",component:"coral-feature",tags:["autodocs"],parameters:{docs:B}},o={name:"Характеристика",...b("coral-feature",{description:"До моря пять минут пешком",symbol:["ui--seawaves--regular","ui--map--solid","ui--check--regular","ui--sunlight--regular"]}),render:x,play:async({canvasElement:s,canvas:t,args:r,globals:n})=>{r=h(r,n);const e=s.querySelector("coral-feature");await e.updateComplete,await a(e).toBeVisible(),await a(e.variant).toBe(r.variant),await a(e.querySelector("p").textContent).toBe(r.description),await a(e.querySelector("coral-icon")).toHaveAttribute("icon",r.symbol),await a(t.getByText("Скопировать")).toBeVisible()}},c={tags:["!dev"],...o,name:"Без подложки",args:{...o.args,variant:"plain",symbol:"ui--map--solid",description:"До центра Сочи 2 км"}},i=b("coral-feature"),l={name:"Характеристики отеля",...i,parameters:{...i.parameters,exampleHtml:`<div style="display: flex; flex-wrap: wrap; gap: 12px">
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
</div>`},render:x,play:async({canvasElement:s,args:t,globals:r})=>{t=h(t,r);const n=s.querySelectorAll("coral-feature");await a(n).toHaveLength(3);for(const e of n)await e.updateComplete,await a(e.querySelector("p")).toBeVisible(),await a(e.variant).toBe(t.variant)}},H=["Example","Plain","Hotel"];var u,p,m;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(m=(p=o.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var d,f,g;c.parameters={...c.parameters,docs:{...(d=c.parameters)==null?void 0:d.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Без подложки',
    args: { ...Example.args, variant: 'plain', symbol: 'ui--map--solid', description: 'До центра Сочи 2 км' },
}`,...(g=(f=c.parameters)==null?void 0:f.docs)==null?void 0:g.source}}};var y,v,w;l.parameters={...l.parameters,docs:{...(y=l.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
}`,...(w=(v=l.parameters)==null?void 0:v.docs)==null?void 0:w.source}}};export{o as Example,l as Hotel,c as Plain,H as __namedExportsOrder,_ as default};
