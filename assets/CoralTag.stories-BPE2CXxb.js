import{s as _}from"./iframe-CBfYLOiI.js";import{c as b,r as h,a as C}from"./component-CqMp7Y42.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-CY072yGB.js";_();const{expect:a}=__STORYBOOK_MODULE_TEST__,{args:f,argTypes:i,parameters:O}=C("coral-tag"),A={id:"coral-tag",title:"Иконки и метки/Метка",component:"coral-tag",tags:["autodocs"],parameters:{docs:b}},e={name:"Метка",args:{...f,text:"Первая береговая линия"},argTypes:{...i,text:{name:"Текст метки",control:"text"},icon:{...i.icon,control:{type:"select",labels:{"ui--map--solid":"Карта","ui--sunlight--regular":"Солнце","ui--seawaves--regular":"Волны","ui--calendar--regular":"Календарь","":"Без иконки"}}}},parameters:{controls:{include:[...O.controls.include,"text","Текст метки"]}},render:h,play:async({canvasElement:v,canvas:S,args:s})=>{const t=v.querySelector("coral-tag");await t.updateComplete,await a(t).toBeVisible(),await a(t.textContent).toBe(s.text);const c=t.shadowRoot.querySelector("coral-icon");s.icon?await a(c).toHaveAttribute("icon",s.icon):await a(c).toBeNull(),await a(S.getByText("Скопировать")).toBeVisible()}},r={...e,name:"Без иконки",args:{...e.args,icon:"",text:"Всё включено"}},o={...e,name:"Пляж отеля",args:{...e.args,icon:"ui--seawaves--regular",text:"Собственный пляж"}},n={...e,name:"Условия бронирования",args:{...e.args,icon:"ui--calendar--regular",text:"Раннее бронирование"}},D=["Example","WithoutIcon","Beach","EarlyBooking"];var l,p,g;e.parameters={...e.parameters,docs:{...(l=e.parameters)==null?void 0:l.docs,source:{originalSource:`{
    name: 'Метка',
    args: { ...args, text: 'Первая береговая линия' },
    argTypes: {
        ...argTypes,
        text: { name: 'Текст метки', control: 'text' },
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
    play: async ({ canvasElement, canvas, args }) => {
        const tag = canvasElement.querySelector('coral-tag');
        await tag.updateComplete;
        await expect(tag).toBeVisible();
        await expect(tag.textContent).toBe(args.text);
        const icon = tag.shadowRoot.querySelector('coral-icon');
        if (args.icon) await expect(icon).toHaveAttribute('icon', args.icon);
        else await expect(icon).toBeNull();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(g=(p=e.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};var m,u,d;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
    ...Example,
    name: 'Без иконки',
    args: { ...Example.args, icon: '', text: 'Всё включено' },
}`,...(d=(u=r.parameters)==null?void 0:u.docs)==null?void 0:d.source}}};var x,y,w;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
    ...Example,
    name: 'Пляж отеля',
    args: { ...Example.args, icon: 'ui--seawaves--regular', text: 'Собственный пляж' },
}`,...(w=(y=o.parameters)==null?void 0:y.docs)==null?void 0:w.source}}};var B,E,T;n.parameters={...n.parameters,docs:{...(B=n.parameters)==null?void 0:B.docs,source:{originalSource:`{
    ...Example,
    name: 'Условия бронирования',
    args: { ...Example.args, icon: 'ui--calendar--regular', text: 'Раннее бронирование' },
}`,...(T=(E=n.parameters)==null?void 0:E.docs)==null?void 0:T.source}}};export{o as Beach,n as EarlyBooking,e as Example,r as WithoutIcon,D as __namedExportsOrder,A as default};
