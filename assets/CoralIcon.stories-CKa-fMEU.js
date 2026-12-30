import{s as T}from"./iframe-CaygT3N8.js";import{f as F,b as O,c as D}from"./builder-CjHk_v5M.js";import{c as P,r as I,a as R}from"./component-NoeWx6B8.js";import"./preload-helper-Dp1pzeXC.js";import"./accordion-DIWaWXth.js";import"./blocks-SjEbuVbh.js";T();const{expect:s}=__STORYBOOK_MODULE_TEST__,M={id:"coral-icon",title:"Иконки и метки/Иконка",component:"coral-icon",tags:["autodocs"],parameters:{docs:P}},V=R("coral-icon");V.argTypes.icon.if={arg:"src",truthy:!1};const e={name:"Иконка",...V,render:(a,r)=>I({...a,icon:a.src?"":a.icon},r),play:async({canvasElement:a,canvas:r,args:o})=>{const c=a.querySelector("coral-icon");await c.updateComplete,await s(c).toBeVisible(),await s(c.src).toBe(o.src),await s(c.icon).toBe(o.src?"":o.icon),await s(c.shape).toBe(o.shape),await s(r.getByText("Скопировать")).toBeVisible()}},n={name:"Конструктор",parameters:O,args:{icon:e.args.icon,source:"catalog",src:"",shape:"pill",box:"56",symbolSize:"24","back-color":"","fore-color":"",wrapSection:!0},render:F,play:async a=>{const r=await D(a);if(!r)return;await s(r).toBeVisible();const o=a.args.source==="url"?"src":"icon";await s(r).toHaveAttribute(o,a.args[o])}},t={tags:["!dev"],...e,name:"Вертикальный символ",args:{...e.args,icon:"users-male1_user-solid","symbol-size":"32px"}},i={tags:["!dev"],...e,name:"Скруглённая подложка",args:{...e.args,icon:"ui--map--solid",shape:"rounded","icon-size":"72px","symbol-size":"36px"}},l={tags:["!dev"],...e,name:"Цвета подложки и символа",args:{...e.args,icon:"ui--seawaves--regular","back-color":"#D7F5F2","fore-color":"#006660"}},m={...e,name:"Свой SVG по адресу",args:{...e.args,icon:"",src:"https://b2ccdn.coral.ru/content/lib/corallium/icons/ui--calendar--regular.svg"}},U=["Example","Builder","Portrait","Rounded","CustomColors","CustomSvg"];var p,u,d;e.parameters={...e.parameters,docs:{...(p=e.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
}`,...(d=(u=e.parameters)==null?void 0:u.docs)==null?void 0:d.source}}};var g,x,b;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
    name: 'Конструктор',
    parameters: builderParameters,
    args: {
        icon: Example.args.icon, source: 'catalog', src: '', shape: 'pill', box: '56', symbolSize: '24',
        'back-color': '', 'fore-color': '', wrapSection: true,
    },
    render: renderIcon,
    play: async context => {
        const element = await checkBuilder(context);
        if (!element) return;
        await expect(element).toBeVisible();
        const key = context.args.source === 'url' ? 'src' : 'icon';
        await expect(element).toHaveAttribute(key, context.args[key]);
    },
}`,...(b=(x=n.parameters)==null?void 0:x.docs)==null?void 0:b.source}}};var y,w,B;t.parameters={...t.parameters,docs:{...(y=t.parameters)==null?void 0:y.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Вертикальный символ',
    args: { ...Example.args, icon: 'users-male1_user-solid', 'symbol-size': '32px' },
}`,...(B=(w=t.parameters)==null?void 0:w.docs)==null?void 0:B.source}}};var v,S,E;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Скруглённая подложка',
    args: { ...Example.args, icon: 'ui--map--solid', shape: 'rounded', 'icon-size': '72px', 'symbol-size': '36px' },
}`,...(E=(S=i.parameters)==null?void 0:S.docs)==null?void 0:E.source}}};var f,h,C;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Цвета подложки и символа',
    args: { ...Example.args, icon: 'ui--seawaves--regular', 'back-color': '#D7F5F2', 'fore-color': '#006660' },
}`,...(C=(h=l.parameters)==null?void 0:h.docs)==null?void 0:C.source}}};var _,k,z;m.parameters={...m.parameters,docs:{...(_=m.parameters)==null?void 0:_.docs,source:{originalSource:`{
    ...Example,
    name: 'Свой SVG по адресу',
    args: { ...Example.args, icon: '', src: 'https://b2ccdn.coral.ru/content/lib/corallium/icons/ui--calendar--regular.svg' },
}`,...(z=(k=m.parameters)==null?void 0:k.docs)==null?void 0:z.source}}};export{n as Builder,l as CustomColors,m as CustomSvg,e as Example,t as Portrait,i as Rounded,U as __namedExportsOrder,M as default};
