import{s as z}from"./iframe-wPs_igDk.js";import{r as T,b as _,c as A}from"./builder-DYw0_y5H.js";import{e as S,c as k,r as q}from"./component-BaXitkrN.js";import"./preload-helper-Dp1pzeXC.js";import"./accordion-DIWaWXth.js";import"./blocks-DYhHUdYE.js";z();const{expect:r}=__STORYBOOK_MODULE_TEST__,{trait:E,shape:H,size:O}=S["coral-button"].controls,u=S["coral-button"].defaults,a={trait:"Оформление",shape:"Форма",size:"Размер",disabled:"Отключена","icon-prefix":"Иконка слева","icon-suffix":"Иконка справа",action:"Тип действия"},o={category:"Настройки компонента"},W={id:"coral-button",title:"Кнопки/Кнопка",component:"coral-button",tags:["autodocs"],parameters:{docs:k,controls:{include:[...Object.keys(a),...Object.values(a)]}},args:{trait:u.trait,shape:u.shape,size:u.size,disabled:!1,"icon-prefix":"","icon-suffix":"",action:"button"},argTypes:{trait:{name:a.trait,table:o,control:"select",options:E},shape:{name:a.shape,table:o,control:"select",options:H},size:{name:a.size,table:o,control:"select",options:O},disabled:{name:a.disabled,table:o,control:"boolean"},"icon-prefix":{name:a["icon-prefix"],table:o,control:"text"},"icon-suffix":{name:a["icon-suffix"],table:o,control:"text"},action:{name:a.action,table:{category:"Настройки примера"},options:["button","a"],control:{type:"select",labels:{button:"<button>",a:"<a>"}}}}},s={name:"Кнопка",render:q,play:async({canvas:e,args:t})=>{const c=e.getByRole(t.action==="a"?"link":"button",{name:"Забронировать"});await r(c).toBeVisible(),await r(e.getByText("Скопировать")).toBeVisible()}},i={tags:["!dev"],...s,name:"Иконки по обе стороны текста",args:{"icon-prefix":"transportation-plane-regular","icon-suffix":"ui--rightarrow--regular"}},n={name:"Конструктор",parameters:_,args:{actionLabel:"Забронировать",actionUrl:"",newTab:!1,wrapSection:!0},argTypes:{size:{options:void 0}},render:T,play:async e=>{const t=await A(e);if(!t)return;const c=t.querySelector(e.args.action);await r(c).toBeVisible(),await r(t.hasAttribute("disabled")).toBe(e.args.disabled),e.args.action==="a"&&await r(c).toHaveAttribute("href",e.args.actionUrl)}},l={...n,tags:["!dev"],name:"Адаптивная ссылка в новой вкладке",args:{...n.args,action:"a",actionUrl:"/tours/",newTab:!0,size:"small / medium / large",...i.args},play:async e=>{await n.play(e);const t=e.canvasElement.querySelector("coral-button");await r(t).toHaveAttribute("size",e.args.size),await r(t.querySelector("a")).toHaveAttribute("target","_blank"),await r(t.querySelector("a")).toHaveAttribute("rel","noopener noreferrer")}},j=["Example","WithIcons","Builder","ResponsiveLink"];var p,m,b;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`{
    name: 'Кнопка',
    render: renderComponent,
    play: async ({ canvas, args }) => {
        const action = canvas.getByRole(args.action === 'a' ? 'link' : 'button', { name: 'Забронировать' });
        await expect(action).toBeVisible();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(b=(m=s.parameters)==null?void 0:m.docs)==null?void 0:b.source}}};var d,g,f;i.parameters={...i.parameters,docs:{...(d=i.parameters)==null?void 0:d.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Иконки по обе стороны текста',
    args: { 'icon-prefix': 'transportation-plane-regular', 'icon-suffix': 'ui--rightarrow--regular' },
}`,...(f=(g=i.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};var x,y,w;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
    name: 'Конструктор',
    parameters: builderParameters,
    args: { actionLabel: 'Забронировать', actionUrl: '', newTab: false, wrapSection: true },
    argTypes: { size: { options: undefined } },
    render: renderButton,
    play: async context => {
        const element = await checkBuilder(context);
        if (!element) return;
        const action = element.querySelector(context.args.action);
        await expect(action).toBeVisible();
        await expect(element.hasAttribute('disabled')).toBe(context.args.disabled);
        if (context.args.action === 'a') await expect(action).toHaveAttribute('href', context.args.actionUrl);
    },
}`,...(w=(y=n.parameters)==null?void 0:y.docs)==null?void 0:w.source}}};var B,v,h;l.parameters={...l.parameters,docs:{...(B=l.parameters)==null?void 0:B.docs,source:{originalSource:`{
    ...Builder,
    tags: ['!dev'],
    name: 'Адаптивная ссылка в новой вкладке',
    args: {
        ...Builder.args, action: 'a', actionUrl: '/tours/', newTab: true,
        size: 'small / medium / large', ...WithIcons.args,
    },
    play: async context => {
        await Builder.play(context);
        const button = context.canvasElement.querySelector('coral-button');
        await expect(button).toHaveAttribute('size', context.args.size);
        await expect(button.querySelector('a')).toHaveAttribute('target', '_blank');
        await expect(button.querySelector('a')).toHaveAttribute('rel', 'noopener noreferrer');
    },
}`,...(h=(v=l.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{n as Builder,s as Example,l as ResponsiveLink,i as WithIcons,j as __namedExportsOrder,W as default};
