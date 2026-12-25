import{s as f}from"./iframe-BIsoqTCN.js";import{e as u,c as b,r as g}from"./component-BHNcQ31f.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-OUxtdeHj.js";f();const{expect:s}=__STORYBOOK_MODULE_TEST__,{trait:y,shape:h,size:B}=u["coral-button"].controls,a=u["coral-button"].defaults,e={trait:"Оформление",shape:"Форма",size:"Размер",disabled:"Отключена","icon-prefix":"Иконка слева","icon-suffix":"Иконка справа",action:"Тип действия"},E={id:"coral-button",title:"Кнопки/Кнопка",component:"coral-button",tags:["autodocs"],parameters:{docs:b,controls:{include:[...Object.keys(e),...Object.values(e)]}},args:{trait:a.trait,shape:a.shape,size:a.size,disabled:!1,"icon-prefix":"","icon-suffix":"",action:"button"},argTypes:{trait:{name:e.trait,control:"select",options:y},shape:{name:e.shape,control:"select",options:h},size:{name:e.size,control:"select",options:B},disabled:{name:e.disabled,control:"boolean"},"icon-prefix":{name:e["icon-prefix"],control:"text"},"icon-suffix":{name:e["icon-suffix"],control:"text"},action:{name:e.action,options:["button","a"],control:{type:"select",labels:{button:"<button>",a:"<a>"}}}}},t={name:"Кнопка",render:g,play:async({canvas:n,args:d})=>{const x=n.getByRole(d.action==="a"?"link":"button",{name:"Забронировать"});await s(x).toBeVisible(),await s(n.getByText("Скопировать")).toBeVisible()}},o={...t,name:"Иконки по обе стороны текста",args:{"icon-prefix":"transportation-plane-regular","icon-suffix":"ui--rightarrow--regular"}},T=["Example","WithIcons"];var r,i,c;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
    name: 'Кнопка',
    render: renderComponent,
    play: async ({ canvas, args }) => {
        const action = canvas.getByRole(args.action === 'a' ? 'link' : 'button', { name: 'Забронировать' });
        await expect(action).toBeVisible();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(c=(i=t.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var l,p,m;o.parameters={...o.parameters,docs:{...(l=o.parameters)==null?void 0:l.docs,source:{originalSource:`{
    ...Example,
    name: 'Иконки по обе стороны текста',
    args: { 'icon-prefix': 'transportation-plane-regular', 'icon-suffix': 'ui--rightarrow--regular' },
}`,...(m=(p=o.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};export{t as Example,o as WithIcons,T as __namedExportsOrder,E as default};
