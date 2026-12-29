import{s as _}from"./iframe-BVjyzeer.js";import{e as h,c as C,r as S}from"./component-BFRtigg6.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-DAqbK93b.js";_();const{expect:r}=__STORYBOOK_MODULE_TEST__,{trait:E,shape:T,size:V}=h["coral-button"].controls,p=h["coral-button"].defaults,a={trait:"Оформление",shape:"Форма",size:"Размер",disabled:"Отключена","icon-prefix":"Иконка слева","icon-suffix":"Иконка справа",action:"Тип действия"},o={category:"Настройки компонента"},R={id:"coral-button",title:"Кнопки/Кнопка",component:"coral-button",tags:["autodocs"],parameters:{docs:C,controls:{include:[...Object.keys(a),...Object.values(a)]}},args:{trait:p.trait,shape:p.shape,size:p.size,disabled:!1,"icon-prefix":"","icon-suffix":"",action:"button"},argTypes:{trait:{name:a.trait,table:o,control:"select",options:E},shape:{name:a.shape,table:o,control:"select",options:T},size:{name:a.size,table:o,control:"select",options:V},disabled:{name:a.disabled,table:o,control:"boolean"},"icon-prefix":{name:a["icon-prefix"],table:o,control:"text"},"icon-suffix":{name:a["icon-suffix"],table:o,control:"text"},action:{name:a.action,table:{category:"Настройки примера"},options:["button","a"],control:{type:"select",labels:{button:"<button>",a:"<a>"}}}}},s={name:"Кнопка",render:S,play:async({canvas:t,args:n})=>{const e=t.getByRole(n.action==="a"?"link":"button",{name:"Забронировать"});await r(e).toBeVisible(),await r(t.getByText("Скопировать")).toBeVisible()}},c={tags:["!dev"],...s,name:"Иконки по обе стороны текста",args:{"icon-prefix":"transportation-plane-regular","icon-suffix":"ui--rightarrow--regular"}},i={name:"Конструктор",parameters:{controls:{disable:!0},coralBuilder:!0},args:{actionLabel:"Забронировать",wrapSection:!0},render:(t,n)=>S({...t,action:"button"},n,e=>{const u=e.querySelector("button");if(u.textContent=t.actionLabel.trim()||"Забронировать",t.wrapSection){const l=e.ownerDocument.createElement("section");l.className="corallium coral-text-base",e.replaceChildren(`
        `,u,`
    `),e.replaceWith(l),l.append(`
    `,e,`
`)}}),play:async({canvas:t,args:n})=>{const e=t.getByRole("button",{name:n.actionLabel.trim()||"Забронировать"});await r(e).toBeVisible(),await r(!!e.closest("section.corallium")).toBe(n.wrapSection),await r(e.closest("coral-button").hasAttribute("disabled")).toBe(n.disabled),await r(t.getByText("Скопировать")).toBeVisible()}},D=["Example","WithIcons","Builder"];var b,m,d;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
    name: 'Кнопка',
    render: renderComponent,
    play: async ({ canvas, args }) => {
        const action = canvas.getByRole(args.action === 'a' ? 'link' : 'button', { name: 'Забронировать' });
        await expect(action).toBeVisible();
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(d=(m=s.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};var x,g,B;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Иконки по обе стороны текста',
    args: { 'icon-prefix': 'transportation-plane-regular', 'icon-suffix': 'ui--rightarrow--regular' },
}`,...(B=(g=c.parameters)==null?void 0:g.docs)==null?void 0:B.source}}};var f,y,w;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
    name: 'Конструктор',
    parameters: { controls: { disable: true }, coralBuilder: true },
    args: { actionLabel: 'Забронировать', wrapSection: true },
    render: (args, context) => renderComponent({ ...args, action: 'button' }, context, element => {
        const button = element.querySelector('button');
        button.textContent = args.actionLabel.trim() || 'Забронировать';
        if (args.wrapSection) {
            const section = element.ownerDocument.createElement('section');
            section.className = 'corallium coral-text-base';
            element.replaceChildren('\\n        ', button, '\\n    ');
            element.replaceWith(section);
            section.append('\\n    ', element, '\\n');
        }
    }),
    play: async ({ canvas, args }) => {
        const button = canvas.getByRole('button', { name: args.actionLabel.trim() || 'Забронировать' });
        await expect(button).toBeVisible();
        await expect(Boolean(button.closest('section.corallium'))).toBe(args.wrapSection);
        await expect(button.closest('coral-button').hasAttribute('disabled')).toBe(args.disabled);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(w=(y=i.parameters)==null?void 0:y.docs)==null?void 0:w.source}}};export{i as Builder,s as Example,c as WithIcons,D as __namedExportsOrder,R as default};
