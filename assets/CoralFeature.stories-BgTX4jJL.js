import{s as b}from"./iframe-CBfYLOiI.js";import{c as C,r as w,a as x}from"./component-CqMp7Y42.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-CY072yGB.js";b();const{expect:a}=__STORYBOOK_MODULE_TEST__,k={id:"coral-feature",title:"Иконки и метки/Характеристика",component:"coral-feature",tags:["autodocs"],parameters:{docs:C}},o={name:"Характеристика",...x("coral-feature",{description:"До моря пять минут пешком",symbol:["ui--seawaves--regular","ui--map--solid","ui--check--regular","ui--sunlight--regular"]}),render:w,play:async({canvasElement:c,canvas:l,args:r})=>{const e=c.querySelector("coral-feature");await e.updateComplete,await a(e).toBeVisible(),await a(e.variant).toBe(r.variant),await a(e.querySelector("p").textContent).toBe(r.description),await a(e.querySelector("coral-icon")).toHaveAttribute("icon",r.symbol),await a(l.getByText("Скопировать")).toBeVisible()}},t={...o,name:"Без подложки",args:{...o.args,variant:"plain",symbol:"ui--map--solid",description:"До центра Сочи 2 км"}},i=x("coral-feature"),n={name:"Характеристики отеля",...i,parameters:{...i.parameters,exampleHtml:`<div style="display: flex; flex-wrap: wrap; gap: 12px">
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
</div>`},render:w,play:async({canvasElement:c,args:l})=>{const r=c.querySelectorAll("coral-feature");await a(r).toHaveLength(3);for(const e of r)await e.updateComplete,await a(e.querySelector("p")).toBeVisible(),await a(e.variant).toBe(l.variant)}},q=["Example","Plain","Hotel"];var s,u,p;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
    name: 'Характеристика',
    ...controlsFor('coral-feature', {
        description: 'До моря пять минут пешком',
        symbol: ['ui--seawaves--regular', 'ui--map--solid', 'ui--check--regular', 'ui--sunlight--regular'],
    }),
    render: renderComponent,
    play: async ({ canvasElement, canvas, args }) => {
        const feature = canvasElement.querySelector('coral-feature');
        await feature.updateComplete;
        await expect(feature).toBeVisible();
        await expect(feature.variant).toBe(args.variant);
        await expect(feature.querySelector('p').textContent).toBe(args.description);
        await expect(feature.querySelector('coral-icon')).toHaveAttribute('icon', args.symbol);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(p=(u=o.parameters)==null?void 0:u.docs)==null?void 0:p.source}}};var m,d,f;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
    ...Example,
    name: 'Без подложки',
    args: { ...Example.args, variant: 'plain', symbol: 'ui--map--solid', description: 'До центра Сочи 2 км' },
}`,...(f=(d=t.parameters)==null?void 0:d.docs)==null?void 0:f.source}}};var g,y,v;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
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
    play: async ({ canvasElement, args }) => {
        const features = canvasElement.querySelectorAll('coral-feature');
        await expect(features).toHaveLength(3);
        for (const feature of features) {
            await feature.updateComplete;
            await expect(feature.querySelector('p')).toBeVisible();
            await expect(feature.variant).toBe(args.variant);
        }
    },
}`,...(v=(y=n.parameters)==null?void 0:y.docs)==null?void 0:v.source}}};export{o as Example,n as Hotel,t as Plain,q as __namedExportsOrder,k as default};
