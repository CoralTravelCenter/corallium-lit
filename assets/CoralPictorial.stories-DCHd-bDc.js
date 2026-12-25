import{s as z}from"./iframe-DuGrlYz3.js";import{c as G,r as U,a as J,e as Q}from"./component-BlDgxrp_.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-Cdi1kjwF.js";z();const{expect:n}=__STORYBOOK_MODULE_TEST__,ae={id:"coral-pictorial",title:"Карточки и контент/Карточка с изображением",component:"coral-pictorial",tags:["autodocs"],parameters:{docs:G}};function Y(r,e){const t=r.querySelector("coral-image");if(t.setAttribute("src",e.src),t.setAttribute("alt",e.alt),e.narrowSrc){const a=t.cloneNode();a.slot="visual-phone",a.setAttribute("src",e.narrowSrc),t.before(a,`
    `)}}const o={name:"Карточка с изображением",...J("coral-pictorial",{titleText:"Mantera Resort & Congress",description:"Отдых у моря, прогулки по набережной и завтрак с видом на горы.",actionLabel:"Выбрать отель",src:Q["coral-image"].controls.src,alt:"Курорт Mantera на берегу моря",narrowSrc:""}),render:(r,e)=>U(r,e,Y),play:async({canvasElement:r,canvas:e,args:t})=>{var i,s;const a=r.querySelector("coral-pictorial");await a.updateComplete,await n(a.shadowRoot.querySelector('[part~="card"]')).toHaveClass(t.trait,t.layout),await n(((i=a.querySelector("h3"))==null?void 0:i.textContent)??"").toBe(t.titleText),await n(((s=a.querySelector("button"))==null?void 0:s.textContent)??"").toBe(t.actionLabel);const c=a.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0];await n(c.getAttribute("src")).toBe(c.slot==="visual-phone"?t.narrowSrc:t.src),await n(e.getByText("Скопировать")).toBeVisible()}},b={"start start":"Сверху слева","start end":"Сверху справа","end start":"Снизу слева","end end":"Снизу справа"},T={control:{type:"select",labels:b},options:Object.keys(b)},h={"ui--seawaves--regular":"Волны","ui--sunlight--regular":"Солнце","ui--map--solid":"Карта","ui--calendar--regular":"Календарь","":"Без иконки"},S={control:{type:"select",labels:h},options:Object.keys(h)},E={firstTag:{name:"Первый тег",control:"text"},firstTagIcon:{name:"Иконка первого тега",...S},secondTag:{name:"Второй тег",control:"text"},secondTagIcon:{name:"Иконка второго тега",...S},tagsPlace:{name:"Положение тегов",...T},geotag:{name:"Геометка",control:"text"},geotagPlace:{name:"Положение геометки",...T}};function X(r,e){Y(r,e);const t=[[e.firstTag,e.firstTagIcon],[e.secondTag,e.secondTagIcon]].filter(([a])=>a);for(const a of r.querySelectorAll("coral-image"))if(e.geotag&&(a.setAttribute("geotag",e.geotag),a.setAttribute("geotag-place",e.geotagPlace)),!!t.length){a.setAttribute("features-place",e.tagsPlace);for(const[c,i]of t){const s=a.ownerDocument.createElement("coral-tag");s.slot="features",i&&s.setAttribute("icon",i),s.textContent=c,a.append(`
        `,s)}a.append(`
    `)}}const p={name:"Карточка с тегами на фото",args:{...o.args,firstTag:"Первая береговая линия",secondTag:"Открытый бассейн",firstTagIcon:"ui--seawaves--regular",secondTagIcon:"ui--sunlight--regular",tagsPlace:"start start",geotag:"Сочи",geotagPlace:"end start"},argTypes:{...o.argTypes,...E},parameters:{controls:{include:[...o.parameters.controls.include,...Object.entries(E).flatMap(([r,e])=>[r,e.name])]}},render:(r,e)=>U(r,e,X),play:async r=>{await o.play(r);const{canvasElement:e,args:t}=r,c=e.querySelector("coral-pictorial").shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0];await c.updateComplete;const i=c.shadowRoot.querySelector('slot[name="features"]').assignedElements();await n(i.map(l=>l.textContent)).toEqual([t.firstTag,t.secondTag].filter(Boolean));const s=[t.firstTagIcon,t.secondTagIcon].filter((l,g)=>[t.firstTag,t.secondTag][g]);for(const[l,g]of i.entries()){await g.updateComplete,await n(g).toBeVisible();const y=g.shadowRoot.querySelector("coral-icon");s[l]?await n(y).toHaveAttribute("icon",s[l]):await n(y).toBeNull()}const f=c.shadowRoot.querySelector('[part="geotag-label"]');t.geotag?(await n(f).toBeVisible(),await n(f.textContent).toBe(t.geotag)):await n(f).toBeNull()}},d={...o,name:"Текст поверх фотографии",args:{...o.args,trait:"vivid","info-fraction":"2/5"}},u={...o,name:"Текст слева, фото справа",args:{...o.args,layout:"alt","info-fraction":"1/3",titleText:"Каникулы в Сочи"}},m={...o,name:"Высота по содержимому",args:{...o.args,"auto-height":!0,titleText:"Выходные у моря",description:"Две ночи с завтраком."}},x={...o,name:"Без кнопки",args:{...o.args,actionLabel:""}},w={...o,name:"Фото для узкой карточки",args:{...o.args,titleText:"Зимняя Турция",description:"Выберите курорт для первых спусков или катания на сложных трассах.",src:"https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_6.webp",narrowSrc:"https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_5.webp",alt:"Заснеженные склоны в Турции",actionLabel:"Выбрать курорт"}},oe=["Example","WithTags","Vivid","Reversed","AutoHeight","WithoutAction","Responsive"];var v,_,C;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
    name: 'Карточка с изображением',
    ...controlsFor('coral-pictorial', {
        titleText: 'Mantera Resort & Congress', description: 'Отдых у моря, прогулки по набережной и завтрак с видом на горы.',
        actionLabel: 'Выбрать отель', src: examples['coral-image'].controls.src, alt: 'Курорт Mantera на берегу моря',
        narrowSrc: '',
    }),
    render: (args, context) => renderComponent(args, context, prepareCard),
    play: async ({ canvasElement, canvas, args }) => {
        const card = canvasElement.querySelector('coral-pictorial');
        await card.updateComplete;
        await expect(card.shadowRoot.querySelector('[part~="card"]')).toHaveClass(args.trait, args.layout);
        await expect(card.querySelector('h3')?.textContent ?? '').toBe(args.titleText);
        await expect(card.querySelector('button')?.textContent ?? '').toBe(args.actionLabel);
        const image = card.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0];
        await expect(image.getAttribute('src')).toBe(image.slot === 'visual-phone' ? args.narrowSrc : args.src);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(C=(_=o.parameters)==null?void 0:_.docs)==null?void 0:C.source}}};var q,B,R;p.parameters={...p.parameters,docs:{...(q=p.parameters)==null?void 0:q.docs,source:{originalSource:`{
    name: 'Карточка с тегами на фото',
    args: {
        ...Example.args, firstTag: 'Первая береговая линия', secondTag: 'Открытый бассейн',
        firstTagIcon: 'ui--seawaves--regular', secondTagIcon: 'ui--sunlight--regular',
        tagsPlace: 'start start', geotag: 'Сочи', geotagPlace: 'end start',
    },
    argTypes: { ...Example.argTypes, ...tagControls },
    parameters: { controls: { include: [
        ...Example.parameters.controls.include,
        ...Object.entries(tagControls).flatMap(([key, field]) => [key, field.name]),
    ] } },
    render: (args, context) => renderComponent(args, context, prepareTaggedCard),
    play: async (context) => {
        await Example.play(context);
        const { canvasElement, args } = context;
        const card = canvasElement.querySelector('coral-pictorial');
        const image = card.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0];
        await image.updateComplete;
        const tags = image.shadowRoot.querySelector('slot[name="features"]').assignedElements();
        await expect(tags.map(tag => tag.textContent)).toEqual([args.firstTag, args.secondTag].filter(Boolean));
        const icons = [args.firstTagIcon, args.secondTagIcon].filter((_, i) => [args.firstTag, args.secondTag][i]);
        for (const [index, tag] of tags.entries()) {
            await tag.updateComplete;
            await expect(tag).toBeVisible();
            const icon = tag.shadowRoot.querySelector('coral-icon');
            if (icons[index]) await expect(icon).toHaveAttribute('icon', icons[index]);
            else await expect(icon).toBeNull();
        }
        const place = image.shadowRoot.querySelector('[part="geotag-label"]');
        if (args.geotag) {
            await expect(place).toBeVisible();
            await expect(place.textContent).toBe(args.geotag);
        } else await expect(place).toBeNull();
    },
}`,...(R=(B=p.parameters)==null?void 0:B.docs)==null?void 0:R.source}}};var A,I,L;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
    ...Example,
    name: 'Текст поверх фотографии',
    args: { ...Example.args, trait: 'vivid', 'info-fraction': '2/5' },
}`,...(L=(I=d.parameters)==null?void 0:I.docs)==null?void 0:L.source}}};var O,P,k;u.parameters={...u.parameters,docs:{...(O=u.parameters)==null?void 0:O.docs,source:{originalSource:`{
    ...Example,
    name: 'Текст слева, фото справа',
    args: { ...Example.args, layout: 'alt', 'info-fraction': '1/3', titleText: 'Каникулы в Сочи' },
}`,...(k=(P=u.parameters)==null?void 0:P.docs)==null?void 0:k.source}}};var V,M,H;m.parameters={...m.parameters,docs:{...(V=m.parameters)==null?void 0:V.docs,source:{originalSource:`{
    ...Example,
    name: 'Высота по содержимому',
    args: { ...Example.args, 'auto-height': true, titleText: 'Выходные у моря', description: 'Две ночи с завтраком.' },
}`,...(H=(M=m.parameters)==null?void 0:M.docs)==null?void 0:H.source}}};var N,j,W;x.parameters={...x.parameters,docs:{...(N=x.parameters)==null?void 0:N.docs,source:{originalSource:`{
    ...Example,
    name: 'Без кнопки',
    args: { ...Example.args, actionLabel: '' },
}`,...(W=(j=x.parameters)==null?void 0:j.docs)==null?void 0:W.source}}};var D,F,K;w.parameters={...w.parameters,docs:{...(D=w.parameters)==null?void 0:D.docs,source:{originalSource:`{
    ...Example,
    name: 'Фото для узкой карточки',
    args: {
        ...Example.args, titleText: 'Зимняя Турция',
        description: 'Выберите курорт для первых спусков или катания на сложных трассах.',
        src: 'https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_6.webp',
        narrowSrc: 'https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_5.webp',
        alt: 'Заснеженные склоны в Турции', actionLabel: 'Выбрать курорт',
    },
}`,...(K=(F=w.parameters)==null?void 0:F.docs)==null?void 0:K.source}}};export{m as AutoHeight,o as Example,w as Responsive,u as Reversed,d as Vivid,p as WithTags,x as WithoutAction,oe as __namedExportsOrder,ae as default};
