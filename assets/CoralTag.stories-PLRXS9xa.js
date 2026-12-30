import{s as O}from"./iframe-BToH7OR1.js";import{c as k,r as q,a as V,t as f}from"./component-z16DSrKg.js";import{g as R,b as D,c as H}from"./builder-BG1O1mNY.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-CzUD1RvF.js";import"./accordion-DIWaWXth.js";O();const{expect:a}=__STORYBOOK_MODULE_TEST__,{args:I,argTypes:p,parameters:N}=V("coral-tag"),U={id:"coral-tag",title:"Иконки и метки/Метка",component:"coral-tag",tags:["autodocs"],parameters:{docs:k}},e={name:"Метка",args:{...I,text:"Первая береговая линия"},argTypes:{...p,text:{name:"Текст метки",table:{category:"Содержимое"},control:"text"},icon:{...p.icon,control:{type:"select",labels:{"ui--map--solid":"Карта","ui--sunlight--regular":"Солнце","ui--seawaves--regular":"Волны","ui--calendar--regular":"Календарь","":"Без иконки"}}}},parameters:{controls:{include:[...N.controls.include,"text","Текст метки"]}},render:q,play:async({canvasElement:t,canvas:r,args:n,globals:A})=>{n=f(n,A);const o=t.querySelector("coral-tag");await o.updateComplete,await a(o).toBeVisible(),await a(o.textContent).toBe(n.text);const g=o.shadowRoot.querySelector("coral-icon");n.icon?await a(g).toHaveAttribute("icon",n.icon):await a(g).toBeNull(),await a(r.getByText("Скопировать")).toBeVisible()}},s={name:"Конструктор",parameters:D,args:{...e.args,wrapSection:!0},render:R,play:async t=>{const r=await H(t);r&&(await a(r.textContent).toBe(f(t.args,t.globals).text),await a(r.getAttribute("icon")??"").toBe(t.args.icon))}},c={tags:["!dev"],...e,name:"Без иконки",args:{...e.args,icon:"",text:"Всё включено"}},i={tags:["!dev"],...e,name:"Пляж отеля",args:{...e.args,icon:"ui--seawaves--regular",text:"Собственный пляж"}},l={tags:["!dev"],...e,name:"Условия бронирования",args:{...e.args,icon:"ui--calendar--regular",text:"Раннее бронирование"}},Y=["Example","Builder","WithoutIcon","Beach","EarlyBooking"];var m,u,d;e.parameters={...e.parameters,docs:{...(m=e.parameters)==null?void 0:m.docs,source:{originalSource:`{
    name: 'Метка',
    args: { ...args, text: 'Первая береговая линия' },
    argTypes: {
        ...argTypes,
        text: { name: 'Текст метки', table: { category: 'Содержимое' }, control: 'text' },
        icon: {
            ...argTypes.icon,
            control: { type: 'select', labels: {
                'ui--map--solid': 'Карта', 'ui--sunlight--regular': 'Солнце',
                'ui--seawaves--regular': 'Волны', 'ui--calendar--regular': 'Календарь', '': 'Без иконки',
            } },
        },
    },
    parameters: { controls: { include: [...parameters.controls.include, 'text', 'Текст метки'] } },
    render: renderComponent,
    play: async ({ canvasElement, canvas, args, globals }) => {
        args = typographyArgs(args, globals);
        const tag = canvasElement.querySelector('coral-tag');
        await tag.updateComplete;
        await expect(tag).toBeVisible();
        await expect(tag.textContent).toBe(args.text);
        const icon = tag.shadowRoot.querySelector('coral-icon');
        if (args.icon) await expect(icon).toHaveAttribute('icon', args.icon);
        else await expect(icon).toBeNull();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(d=(u=e.parameters)==null?void 0:u.docs)==null?void 0:d.source}}};var x,y,w;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
    name: 'Конструктор',
    parameters: builderParameters,
    args: { ...Example.args, wrapSection: true },
    render: renderTag,
    play: async context => {
        const element = await checkBuilder(context);
        if (!element) return;
        await expect(element.textContent).toBe(typographyArgs(context.args, context.globals).text);
        await expect(element.getAttribute('icon') ?? '').toBe(context.args.icon);
    },
}`,...(w=(y=s.parameters)==null?void 0:y.docs)==null?void 0:w.source}}};var B,b,v;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Без иконки',
    args: { ...Example.args, icon: '', text: 'Всё включено' },
}`,...(v=(b=c.parameters)==null?void 0:b.docs)==null?void 0:v.source}}};var E,h,S;i.parameters={...i.parameters,docs:{...(E=i.parameters)==null?void 0:E.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Пляж отеля',
    args: { ...Example.args, icon: 'ui--seawaves--regular', text: 'Собственный пляж' },
}`,...(S=(h=i.parameters)==null?void 0:h.docs)==null?void 0:S.source}}};var T,C,_;l.parameters={...l.parameters,docs:{...(T=l.parameters)==null?void 0:T.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Условия бронирования',
    args: { ...Example.args, icon: 'ui--calendar--regular', text: 'Раннее бронирование' },
}`,...(_=(C=l.parameters)==null?void 0:C.docs)==null?void 0:_.source}}};export{i as Beach,s as Builder,l as EarlyBooking,e as Example,c as WithoutIcon,Y as __namedExportsOrder,U as default};
