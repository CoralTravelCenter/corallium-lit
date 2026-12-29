import{s as f}from"./iframe-Birru2XV.js";import{e as b,c as g,r as y}from"./component-Hj-AvF3C.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-CT7Jq1Mm.js";f();const{expect:r}=__STORYBOOK_MODULE_TEST__,{trait:h,shape:B,size:_}=b["coral-button"].controls,n=b["coral-button"].defaults,e={trait:"Оформление",shape:"Форма",size:"Размер",disabled:"Отключена","icon-prefix":"Иконка слева","icon-suffix":"Иконка справа",action:"Тип действия"},t={category:"Настройки компонента"},T={id:"coral-button",title:"Кнопки/Кнопка",component:"coral-button",tags:["autodocs"],parameters:{docs:g,controls:{include:[...Object.keys(e),...Object.values(e)]}},args:{trait:n.trait,shape:n.shape,size:n.size,disabled:!1,"icon-prefix":"","icon-suffix":"",action:"button"},argTypes:{trait:{name:e.trait,table:t,control:"select",options:h},shape:{name:e.shape,table:t,control:"select",options:B},size:{name:e.size,table:t,control:"select",options:_},disabled:{name:e.disabled,table:t,control:"boolean"},"icon-prefix":{name:e["icon-prefix"],table:t,control:"text"},"icon-suffix":{name:e["icon-suffix"],table:t,control:"text"},action:{name:e.action,table:{category:"Настройки примера"},options:["button","a"],control:{type:"select",labels:{button:"<button>",a:"<a>"}}}}},a={name:"Кнопка",render:y,play:async({canvas:s,args:d})=>{const x=s.getByRole(d.action==="a"?"link":"button",{name:"Забронировать"});await r(x).toBeVisible(),await r(s.getByText("Скопировать")).toBeVisible()}},o={tags:["!dev"],...a,name:"Иконки по обе стороны текста",args:{"icon-prefix":"transportation-plane-regular","icon-suffix":"ui--rightarrow--regular"}},v=["Example","WithIcons"];var i,c,l;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
    name: 'Кнопка',
    render: renderComponent,
    play: async ({ canvas, args }) => {
        const action = canvas.getByRole(args.action === 'a' ? 'link' : 'button', { name: 'Забронировать' });
        await expect(action).toBeVisible();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(l=(c=a.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var p,m,u;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Иконки по обе стороны текста',
    args: { 'icon-prefix': 'transportation-plane-regular', 'icon-suffix': 'ui--rightarrow--regular' },
}`,...(u=(m=o.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};export{a as Example,o as WithIcons,v as __namedExportsOrder,T as default};
