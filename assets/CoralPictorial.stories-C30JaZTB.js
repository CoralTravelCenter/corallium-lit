import{s as G}from"./iframe-KJbaTiqL.js";import{c as J,r as U,a as Q,t as Y,e as X,u as Z}from"./component-DZJYgplx.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-BMigyZmU.js";G();const{expect:n}=__STORYBOOK_MODULE_TEST__,re={id:"coral-pictorial",title:"Карточки и контент/Карточка с изображением",component:"coral-pictorial",tags:["autodocs"],parameters:{docs:J}};function z(a,e){const t=a.querySelector("coral-image");if(t.setAttribute("src",e.src),t.setAttribute("alt",e.alt),e.narrowSrc){const r=t.cloneNode();r.slot="visual-phone",r.setAttribute("src",e.narrowSrc),t.before(r,`
    `)}}const o={name:"Карточка с изображением",...Q("coral-pictorial",{titleText:"Mantera Resort & Congress",description:"Отдых у моря, прогулки по набережной и завтрак с видом на горы.",actionLabel:"Выбрать отель",src:X["coral-image"].controls.src,alt:"Курорт Mantera на берегу моря",narrowSrc:""}),render:(a,e)=>U(a,e,z),play:async({canvasElement:a,canvas:e,args:t,globals:r})=>{var c,g;t=Y(t,r);const s=a.querySelector("coral-pictorial");await s.updateComplete,await n(s.shadowRoot.querySelector('[part~="card"]')).toHaveClass(t.trait,t.layout),await n(((c=s.querySelector("h3"))==null?void 0:c.textContent)??"").toBe(t.titleText),await n(((g=s.querySelector("button"))==null?void 0:g.textContent)??"").toBe(t.actionLabel);const i=s.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0];await n(i.getAttribute("src")).toBe(i.slot==="visual-phone"?t.narrowSrc:t.src),await n(e.getByText("Скопировать")).toBeVisible()}},b={"start start":"Сверху слева","start end":"Сверху справа","end start":"Снизу слева","end end":"Снизу справа"},h={control:{type:"select",labels:b},options:Object.keys(b)},v={"ui--seawaves--regular":"Волны","ui--sunlight--regular":"Солнце","ui--map--solid":"Карта","ui--calendar--regular":"Календарь","":"Без иконки"},S={control:{type:"select",labels:v},options:Object.keys(v)},l={firstTag:{name:"Первый тег",control:"text"},firstTagIcon:{name:"Иконка первого тега",...S},secondTag:{name:"Второй тег",control:"text"},secondTagIcon:{name:"Иконка второго тега",...S},tagsPlace:{name:"Положение тегов",...h},geotag:{name:"Геометка",control:"text"},geotagPlace:{name:"Положение геометки",...h}};for(const a of Object.values(l))a.table={category:"Содержимое"};l.tagsPlace.if={arg:"hasFeatures"};l.firstTagIcon.if={arg:"firstTag"};l.secondTagIcon.if={arg:"secondTag"};l.geotagPlace.if={arg:"geotag"};function $(a,e){z(a,e);const t=[[e.firstTag,e.firstTagIcon],[e.secondTag,e.secondTagIcon]].filter(([r])=>r);for(const r of a.querySelectorAll("coral-image"))if(e.geotag&&(r.setAttribute("geotag",e.geotag),r.setAttribute("geotag-place",e.geotagPlace)),!!t.length){e.tagsPlace&&r.setAttribute("features-place",e.tagsPlace);for(const[s,i]of t){const c=r.ownerDocument.createElement("coral-tag");c.slot="features",i&&c.setAttribute("icon",i),c.textContent=s,r.append(`
        `,c)}r.append(`
    `)}}const u={name:"Карточка с тегами на фото",args:{...o.args,hasFeatures:!0,firstTag:"Первая береговая линия",secondTag:"Открытый бассейн",firstTagIcon:"ui--seawaves--regular",secondTagIcon:"ui--sunlight--regular",tagsPlace:"start start",geotag:"Сочи",geotagPlace:"end start"},argTypes:{...o.argTypes,...l},parameters:{controls:{include:[...o.parameters.controls.include,...Object.entries(l).flatMap(([a,e])=>[a,e.name])]}},render:(a,e)=>(Z(!!(a.firstTag||a.secondTag)),U(a,e,$)),play:async a=>{await o.play(a);const{canvasElement:e}=a,t=Y(a.args,a.globals),s=e.querySelector("coral-pictorial").shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0];await s.updateComplete;const i=s.shadowRoot.querySelector('slot[name="features"]').assignedElements();await n(i.map(p=>p.textContent)).toEqual([t.firstTag,t.secondTag].filter(Boolean));const c=[t.firstTagIcon,t.secondTagIcon].filter((p,d)=>[t.firstTag,t.secondTag][d]);for(const[p,d]of i.entries()){await d.updateComplete,await n(d).toBeVisible();const T=d.shadowRoot.querySelector("coral-icon");c[p]?await n(T).toHaveAttribute("icon",c[p]):await n(T).toBeNull()}const g=s.shadowRoot.querySelector('[part="geotag-label"]');t.geotag?(await n(g).toBeVisible(),await n(g.textContent).toBe(t.geotag)):await n(g).toBeNull()}},m={tags:["!dev"],...o,name:"Текст поверх фотографии",args:{...o.args,trait:"vivid","info-fraction":"2/5"}},f={tags:["!dev"],...o,name:"Текст слева, фото справа",args:{...o.args,layout:"alt","info-fraction":"1/3",titleText:"Каникулы в Сочи"}},x={tags:["!dev"],...o,name:"Высота по содержимому",args:{...o.args,"auto-height":!0,titleText:"Выходные у моря",description:"Две ночи с завтраком."}},y={tags:["!dev"],...o,name:"Без кнопки",args:{...o.args,actionLabel:""}},w={...o,name:"Фото для узкой карточки",args:{...o.args,titleText:"Зимняя Турция",description:"Выберите курорт для первых спусков или катания на сложных трассах.",src:"https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_6.webp",narrowSrc:"https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_5.webp",alt:"Заснеженные склоны в Турции",actionLabel:"Выбрать курорт"}},ne=["Example","WithTags","Vivid","Reversed","AutoHeight","WithoutAction","Responsive"];var E,_,C;o.parameters={...o.parameters,docs:{...(E=o.parameters)==null?void 0:E.docs,source:{originalSource:`{
    name: 'Карточка с изображением',
    ...controlsFor('coral-pictorial', {
        titleText: 'Mantera Resort & Congress', description: 'Отдых у моря, прогулки по набережной и завтрак с видом на горы.',
        actionLabel: 'Выбрать отель', src: examples['coral-image'].controls.src, alt: 'Курорт Mantera на берегу моря',
        narrowSrc: '',
    }),
    render: (args, context) => renderComponent(args, context, prepareCard),
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const card = canvasElement.querySelector('coral-pictorial');
        await card.updateComplete;
        await expect(card.shadowRoot.querySelector('[part~="card"]')).toHaveClass(args.trait, args.layout);
        await expect(card.querySelector('h3')?.textContent ?? '').toBe(args.titleText);
        await expect(card.querySelector('button')?.textContent ?? '').toBe(args.actionLabel);
        const image = card.shadowRoot.querySelector('[part="visual"] slot').assignedElements()[0];
        await expect(image.getAttribute('src')).toBe(image.slot === 'visual-phone' ? args.narrowSrc : args.src);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(C=(_=o.parameters)==null?void 0:_.docs)==null?void 0:C.source}}};var B,q,A;u.parameters={...u.parameters,docs:{...(B=u.parameters)==null?void 0:B.docs,source:{originalSource:`{
    name: 'Карточка с тегами на фото',
    args: {
        ...Example.args, hasFeatures: true, firstTag: 'Первая береговая линия', secondTag: 'Открытый бассейн',
        firstTagIcon: 'ui--seawaves--regular', secondTagIcon: 'ui--sunlight--regular',
        tagsPlace: 'start start', geotag: 'Сочи', geotagPlace: 'end start',
    },
    argTypes: { ...Example.argTypes, ...tagControls },
    parameters: { controls: { include: [
        ...Example.parameters.controls.include,
        ...Object.entries(tagControls).flatMap(([key, field]) => [key, field.name]),
    ] } },
    render: (args, context) => {
        useFeaturePlacement(Boolean(args.firstTag || args.secondTag));
        return renderComponent(args, context, prepareTaggedCard);
    },
    play: async (context) => {
        await Example.play(context);
        const { canvasElement } = context;
        const args = typographyArgs(context.args, context.globals);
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
}`,...(A=(q=u.parameters)==null?void 0:q.docs)==null?void 0:A.source}}};var R,I,P;m.parameters={...m.parameters,docs:{...(R=m.parameters)==null?void 0:R.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Текст поверх фотографии',
    args: { ...Example.args, trait: 'vivid', 'info-fraction': '2/5' },
}`,...(P=(I=m.parameters)==null?void 0:I.docs)==null?void 0:P.source}}};var L,O,k;f.parameters={...f.parameters,docs:{...(L=f.parameters)==null?void 0:L.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Текст слева, фото справа',
    args: { ...Example.args, layout: 'alt', 'info-fraction': '1/3', titleText: 'Каникулы в Сочи' },
}`,...(k=(O=f.parameters)==null?void 0:O.docs)==null?void 0:k.source}}};var V,F,M;x.parameters={...x.parameters,docs:{...(V=x.parameters)==null?void 0:V.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Высота по содержимому',
    args: { ...Example.args, 'auto-height': true, titleText: 'Выходные у моря', description: 'Две ночи с завтраком.' },
}`,...(M=(F=x.parameters)==null?void 0:F.docs)==null?void 0:M.source}}};var H,j,N;y.parameters={...y.parameters,docs:{...(H=y.parameters)==null?void 0:H.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Без кнопки',
    args: { ...Example.args, actionLabel: '' },
}`,...(N=(j=y.parameters)==null?void 0:j.docs)==null?void 0:N.source}}};var W,D,K;w.parameters={...w.parameters,docs:{...(W=w.parameters)==null?void 0:W.docs,source:{originalSource:`{
    ...Example,
    name: 'Фото для узкой карточки',
    args: {
        ...Example.args, titleText: 'Зимняя Турция',
        description: 'Выберите курорт для первых спусков или катания на сложных трассах.',
        src: 'https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_6.webp',
        narrowSrc: 'https://b2ccdn.coral.ru/content/img/gid_po_otdyhu/banner_gorn_turkey_5.webp',
        alt: 'Заснеженные склоны в Турции', actionLabel: 'Выбрать курорт',
    },
}`,...(K=(D=w.parameters)==null?void 0:D.docs)==null?void 0:K.source}}};export{x as AutoHeight,o as Example,w as Responsive,f as Reversed,m as Vivid,u as WithTags,y as WithoutAction,ne as __namedExportsOrder,re as default};
