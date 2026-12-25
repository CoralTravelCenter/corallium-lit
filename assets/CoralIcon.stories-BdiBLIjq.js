import{s as h}from"./iframe-CBfYLOiI.js";import{c as z,r as F,a as V}from"./component-CqMp7Y42.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-CY072yGB.js";h();const{expect:o}=__STORYBOOK_MODULE_TEST__,R={id:"coral-icon",title:"Иконки и метки/Иконка",component:"coral-icon",tags:["autodocs"],parameters:{docs:z}},e={name:"Иконка",...V("coral-icon"),render:F,play:async({canvasElement:_,canvas:v,args:t})=>{const a=_.querySelector("coral-icon");await a.updateComplete,await o(a).toBeVisible(),await o(a.src).toBe(t.src),await o(a.icon).toBe(t.icon),await o(a.shape).toBe(t.shape),await o(v.getByText("Скопировать")).toBeVisible()}},r={...e,name:"Вертикальный символ",args:{...e.args,icon:"users-male1_user-solid","symbol-size":"32px"}},s={...e,name:"Скруглённая подложка",args:{...e.args,icon:"ui--map--solid",shape:"rounded","icon-size":"72px","symbol-size":"36px"}},c={...e,name:"Цвета подложки и символа",args:{...e.args,icon:"ui--seawaves--regular","back-color":"#D7F5F2","fore-color":"#006660"}},n={...e,name:"Свой SVG по адресу",args:{...e.args,icon:"",src:"https://b2ccdn.coral.ru/content/lib/corallium/icons/ui--calendar--regular.svg"}},k=["Example","Portrait","Rounded","CustomColors","CustomSvg"];var i,m,p;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:`{
    name: 'Иконка',
    ...controlsFor('coral-icon'),
    render: renderComponent,
    play: async ({ canvasElement, canvas, args }) => {
        const icon = canvasElement.querySelector('coral-icon');
        await icon.updateComplete;
        await expect(icon).toBeVisible();
        await expect(icon.src).toBe(args.src);
        await expect(icon.icon).toBe(args.icon);
        await expect(icon.shape).toBe(args.shape);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(p=(m=e.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var l,u,d;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
    ...Example,
    name: 'Вертикальный символ',
    args: { ...Example.args, icon: 'users-male1_user-solid', 'symbol-size': '32px' },
}`,...(d=(u=r.parameters)==null?void 0:u.docs)==null?void 0:d.source}}};var g,x,E;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
    ...Example,
    name: 'Скруглённая подложка',
    args: { ...Example.args, icon: 'ui--map--solid', shape: 'rounded', 'icon-size': '72px', 'symbol-size': '36px' },
}`,...(E=(x=s.parameters)==null?void 0:x.docs)==null?void 0:E.source}}};var b,w,B;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
    ...Example,
    name: 'Цвета подложки и символа',
    args: { ...Example.args, icon: 'ui--seawaves--regular', 'back-color': '#D7F5F2', 'fore-color': '#006660' },
}`,...(B=(w=c.parameters)==null?void 0:w.docs)==null?void 0:B.source}}};var S,y,C;n.parameters={...n.parameters,docs:{...(S=n.parameters)==null?void 0:S.docs,source:{originalSource:`{
    ...Example,
    name: 'Свой SVG по адресу',
    args: { ...Example.args, icon: '', src: 'https://b2ccdn.coral.ru/content/lib/corallium/icons/ui--calendar--regular.svg' },
}`,...(C=(y=n.parameters)==null?void 0:y.docs)==null?void 0:C.source}}};export{c as CustomColors,n as CustomSvg,e as Example,r as Portrait,s as Rounded,k as __namedExportsOrder,R as default};
