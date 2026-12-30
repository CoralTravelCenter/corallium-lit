import{s as P}from"./iframe-C8I8eIYv.js";import{f as k,g as D,v as I,b as M}from"./builder-utZFT-h1.js";import{c as G,a as N,t as K,u as L,r as U}from"./component-CjrexAI5.js";import"./preload-helper-Dp1pzeXC.js";import"./accordion-DIWaWXth.js";import"./blocks-DIi7CcvB.js";P();const{expect:o}=__STORYBOOK_MODULE_TEST__,$={id:"coral-image",title:"Изображения и баннеры/Изображение",component:"coral-image",tags:["autodocs"],parameters:{docs:G}},n=N("coral-image",{feature:"",extraFeature:""});n.argTypes["geotag-place"].if={arg:"geotag"};n.args.hasFeatures=!1;n.argTypes["features-place"].if={arg:"hasFeatures"};const Y={"start start":"Сверху слева","start end":"Сверху справа","end start":"Снизу слева","end end":"Снизу справа"};for(const e of["geotag-place","features-place"])n.argTypes[e].control={type:"select",labels:Y};function j(e,s){s.geotag||e.removeAttribute("geotag-place");const a=[s.feature,s.extraFeature].filter(Boolean);a.length||e.removeAttribute("features-place");for(const i of a){const r=e.ownerDocument.createElement("coral-feature");r.slot="features",r.textContent=i,e.append(`
        `,r)}a.length&&e.append(`
    `)}const t={name:"Изображение",...n,render:(e,s)=>(L(!!(e.feature||e.extraFeature)),U(e,s,j)),play:async({canvasElement:e,canvas:s,args:a,globals:i})=>{a=K(a,i);const r=e.querySelector("coral-image");await r.updateComplete;const d=r.shadowRoot.querySelector("img");await o(d).toBeVisible(),await o(d).toHaveAttribute("alt",a.alt);const f=r.shadowRoot.querySelector('[part="geotag-label"]');a.geotag?await o(f).toHaveTextContent(a.geotag.replaceAll(" "," ")):await o(f).toBeNull();const x=r.querySelectorAll('[slot="features"]');await o([...x].map(m=>m.textContent)).toEqual([a.feature,a.extraFeature].filter(Boolean));for(const m of x)await o(m).toBeVisible();await o(s.getByText("Скопировать")).toBeVisible()}},g={tags:["!dev"],...t,name:"Геометка",args:{...t.args,geotag:"Сочи","geotag-place":"end end"}},c={tags:["!dev"],...t,name:"Характеристики отеля",args:{...t.args,hasFeatures:!0,feature:"Первая береговая линия",extraFeature:"Открытый бассейн"}},u={tags:["!dev"],...t,name:"Геометка и характеристики",args:{...c.args,geotag:"Сочи","features-place":"start end"}},l={name:"Конструктор",parameters:M,args:I("coral-image",n.args.src,n.args.alt),render:D,play:k},p={...l,tags:["!dev"],name:"Без описания фотографии",args:{...l.args,alt:"",decorative:!1}},ee=["Example","Geotag","Features","Resort","Builder","MissingAlt"];var y,v,b;t.parameters={...t.parameters,docs:{...(y=t.parameters)==null?void 0:y.docs,source:{originalSource:`{
    name: 'Изображение',
    ...controls,
    render: (args, context) => {
        useFeaturePlacement(Boolean(args.feature || args.extraFeature));
        return renderComponent(args, context, prepareImage);
    },
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const image = canvasElement.querySelector('coral-image');
        await image.updateComplete;
        const photo = image.shadowRoot.querySelector('img');
        await expect(photo).toBeVisible();
        await expect(photo).toHaveAttribute('alt', args.alt);
        const label = image.shadowRoot.querySelector('[part="geotag-label"]');
        if (args.geotag) await expect(label).toHaveTextContent(args.geotag.replaceAll('\\u00a0', ' '));
        else await expect(label).toBeNull();
        const features = image.querySelectorAll('[slot="features"]');
        await expect([...features].map(item => item.textContent)).toEqual([args.feature, args.extraFeature].filter(Boolean));
        for (const feature of features) await expect(feature).toBeVisible();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(b=(v=t.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};var w,B,h;g.parameters={...g.parameters,docs:{...(w=g.parameters)==null?void 0:w.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Геометка',
    args: { ...Example.args, geotag: 'Сочи', 'geotag-place': 'end end' },
}`,...(h=(B=g.parameters)==null?void 0:B.docs)==null?void 0:h.source}}};var F,S,E;c.parameters={...c.parameters,docs:{...(F=c.parameters)==null?void 0:F.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Характеристики отеля',
    args: { ...Example.args, hasFeatures: true, feature: 'Первая береговая линия', extraFeature: 'Открытый бассейн' },
}`,...(E=(S=c.parameters)==null?void 0:S.docs)==null?void 0:E.source}}};var A,q,C;u.parameters={...u.parameters,docs:{...(A=u.parameters)==null?void 0:A.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Геометка и характеристики',
    args: { ...Features.args, geotag: 'Сочи', 'features-place': 'start end' },
}`,...(C=(q=u.parameters)==null?void 0:q.docs)==null?void 0:C.source}}};var T,V,_;l.parameters={...l.parameters,docs:{...(T=l.parameters)==null?void 0:T.docs,source:{originalSource:`{
    name: 'Конструктор',
    parameters: builderParameters,
    args: visualArgs('coral-image', controls.args.src, controls.args.alt),
    render: renderVisual,
    play: checkVisual,
}`,...(_=(V=l.parameters)==null?void 0:V.docs)==null?void 0:_.source}}};var R,O,H;p.parameters={...p.parameters,docs:{...(R=p.parameters)==null?void 0:R.docs,source:{originalSource:`{
    ...Builder, tags: ['!dev'], name: 'Без описания фотографии',
    args: { ...Builder.args, alt: '', decorative: false },
}`,...(H=(O=p.parameters)==null?void 0:O.docs)==null?void 0:H.source}}};export{l as Builder,t as Example,c as Features,g as Geotag,p as MissingAlt,u as Resort,ee as __namedExportsOrder,$ as default};
