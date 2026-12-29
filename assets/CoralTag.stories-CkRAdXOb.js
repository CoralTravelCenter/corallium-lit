import{s as S}from"./iframe-S-8CmtPc.js";import{c as _,r as C,a as f,t as O}from"./component-BlX2lp6B.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-PEOmNlzH.js";S();const{expect:t}=__STORYBOOK_MODULE_TEST__,{args:q,argTypes:l,parameters:A}=f("coral-tag"),H={id:"coral-tag",title:"Иконки и метки/Метка",component:"coral-tag",tags:["autodocs"],parameters:{docs:_}},e={name:"Метка",args:{...q,text:"Первая береговая линия"},argTypes:{...l,text:{name:"Текст метки",table:{category:"Содержимое"},control:"text"},icon:{...l.icon,control:{type:"select",labels:{"ui--map--solid":"Карта","ui--sunlight--regular":"Солнце","ui--seawaves--regular":"Волны","ui--calendar--regular":"Календарь","":"Без иконки"}}}},parameters:{controls:{include:[...A.controls.include,"text","Текст метки"]}},render:C,play:async({canvasElement:b,canvas:T,args:a,globals:h})=>{a=O(a,h);const r=b.querySelector("coral-tag");await r.updateComplete,await t(r).toBeVisible(),await t(r.textContent).toBe(a.text);const c=r.shadowRoot.querySelector("coral-icon");a.icon?await t(c).toHaveAttribute("icon",a.icon):await t(c).toBeNull(),await t(T.getByText("Скопировать")).toBeVisible()}},o={tags:["!dev"],...e,name:"Без иконки",args:{...e.args,icon:"",text:"Всё включено"}},n={tags:["!dev"],...e,name:"Пляж отеля",args:{...e.args,icon:"ui--seawaves--regular",text:"Собственный пляж"}},s={tags:["!dev"],...e,name:"Условия бронирования",args:{...e.args,icon:"ui--calendar--regular",text:"Раннее бронирование"}},I=["Example","WithoutIcon","Beach","EarlyBooking"];var i,g,p;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(p=(g=e.parameters)==null?void 0:g.docs)==null?void 0:p.source}}};var m,u,d;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Без иконки',
    args: { ...Example.args, icon: '', text: 'Всё включено' },
}`,...(d=(u=o.parameters)==null?void 0:u.docs)==null?void 0:d.source}}};var x,y,w;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Пляж отеля',
    args: { ...Example.args, icon: 'ui--seawaves--regular', text: 'Собственный пляж' },
}`,...(w=(y=n.parameters)==null?void 0:y.docs)==null?void 0:w.source}}};var v,B,E;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Условия бронирования',
    args: { ...Example.args, icon: 'ui--calendar--regular', text: 'Раннее бронирование' },
}`,...(E=(B=s.parameters)==null?void 0:B.docs)==null?void 0:E.source}}};export{n as Beach,s as EarlyBooking,e as Example,o as WithoutIcon,I as __namedExportsOrder,H as default};
