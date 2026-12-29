import{s as f}from"./iframe-Ck6sfS_9.js";import{c as z,r as T,a as V}from"./component-DjQpB4zL.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-KSa_Hn6_.js";f();const{expect:s}=__STORYBOOK_MODULE_TEST__,k={id:"coral-icon",title:"Иконки и метки/Иконка",component:"coral-icon",tags:["autodocs"],parameters:{docs:z}},h=V("coral-icon");h.argTypes.icon.if={arg:"src",truthy:!1};const e={name:"Иконка",...h,render:(a,p)=>T({...a,icon:a.src?"":a.icon},p),play:async({canvasElement:a,canvas:p,args:r})=>{const o=a.querySelector("coral-icon");await o.updateComplete,await s(o).toBeVisible(),await s(o.src).toBe(r.src),await s(o.icon).toBe(r.src?"":r.icon),await s(o.shape).toBe(r.shape),await s(p.getByText("Скопировать")).toBeVisible()}},c={tags:["!dev"],...e,name:"Вертикальный символ",args:{...e.args,icon:"users-male1_user-solid","symbol-size":"32px"}},n={tags:["!dev"],...e,name:"Скруглённая подложка",args:{...e.args,icon:"ui--map--solid",shape:"rounded","icon-size":"72px","symbol-size":"36px"}},t={tags:["!dev"],...e,name:"Цвета подложки и символа",args:{...e.args,icon:"ui--seawaves--regular","back-color":"#D7F5F2","fore-color":"#006660"}},i={...e,name:"Свой SVG по адресу",args:{...e.args,icon:"",src:"https://b2ccdn.coral.ru/content/lib/corallium/icons/ui--calendar--regular.svg"}},q=["Example","Portrait","Rounded","CustomColors","CustomSvg"];var m,l,d;e.parameters={...e.parameters,docs:{...(m=e.parameters)==null?void 0:m.docs,source:{originalSource:`{
    name: 'Иконка',
    ...controls,
    render: (args, context) => renderComponent({ ...args, icon: args.src ? '' : args.icon }, context),
    play: async ({ canvasElement, canvas, args }) => {
        const icon = canvasElement.querySelector('coral-icon');
        await icon.updateComplete;
        await expect(icon).toBeVisible();
        await expect(icon.src).toBe(args.src);
        await expect(icon.icon).toBe(args.src ? '' : args.icon);
        await expect(icon.shape).toBe(args.shape);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(d=(l=e.parameters)==null?void 0:l.docs)==null?void 0:d.source}}};var u,g,x;c.parameters={...c.parameters,docs:{...(u=c.parameters)==null?void 0:u.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Вертикальный символ',
    args: { ...Example.args, icon: 'users-male1_user-solid', 'symbol-size': '32px' },
}`,...(x=(g=c.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};var v,E,b;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Скруглённая подложка',
    args: { ...Example.args, icon: 'ui--map--solid', shape: 'rounded', 'icon-size': '72px', 'symbol-size': '36px' },
}`,...(b=(E=n.parameters)==null?void 0:E.docs)==null?void 0:b.source}}};var w,y,B;t.parameters={...t.parameters,docs:{...(w=t.parameters)==null?void 0:w.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Цвета подложки и символа',
    args: { ...Example.args, icon: 'ui--seawaves--regular', 'back-color': '#D7F5F2', 'fore-color': '#006660' },
}`,...(B=(y=t.parameters)==null?void 0:y.docs)==null?void 0:B.source}}};var S,C,_;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
    ...Example,
    name: 'Свой SVG по адресу',
    args: { ...Example.args, icon: '', src: 'https://b2ccdn.coral.ru/content/lib/corallium/icons/ui--calendar--regular.svg' },
}`,...(_=(C=i.parameters)==null?void 0:C.docs)==null?void 0:_.source}}};export{t as CustomColors,i as CustomSvg,e as Example,c as Portrait,n as Rounded,q as __namedExportsOrder,k as default};
