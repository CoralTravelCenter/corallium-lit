import{s as U}from"./iframe-CBfYLOiI.js";import{c as F,r as I,a as P}from"./component-CqMp7Y42.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-CY072yGB.js";U();const{expect:t}=__STORYBOOK_MODULE_TEST__,k={id:"coral-nav-button",title:"Кнопки/Кнопка навигации",component:"coral-nav-button",tags:["autodocs"],parameters:{docs:F}},$={right:"Следующий элемент",left:"Предыдущий элемент",up:"Вверх",down:"Вниз"},e={name:"Кнопка навигации",...P("coral-nav-button"),render:I,play:async({canvasElement:m,canvas:u,args:a})=>{const r=m.querySelector("coral-nav-button");await r.updateComplete;const o=r.shadowRoot.querySelector("button");await t(o).toBeVisible(),await t(o).toHaveAccessibleName(a.label||$[a.preset]),await t(o.disabled).toBe(a.disabled),await t(o.querySelector("coral-icon")).toHaveAttribute("icon",a.icon||`ui--chevron${a.preset}--solid`),await t(u.getByText("Скопировать")).toBeVisible()}},s={...e,name:"Влево",args:{...e.args,preset:"left"}},n={...e,name:"Вверх",args:{...e.args,preset:"up"}},c={...e,name:"Вниз",args:{...e.args,preset:"down"}},l={...e,name:"Отключённая кнопка",args:{...e.args,disabled:!0}},i={...e,name:"Своя иконка и подпись",args:{...e.args,icon:"ui--rightarrow--regular",label:"Следующий отель"}},p={...e,name:"Предыдущий и следующий отель",parameters:{controls:{include:["shape","Форма","disabled","Отключена","theme","Тема"]},exampleHtml:`<div style="display: flex; gap: 12px">
    <coral-nav-button preset="left" label="Предыдущий отель"></coral-nav-button>
    <coral-nav-button preset="right" label="Следующий отель"></coral-nav-button>
</div>`},play:async({canvasElement:m,args:u})=>{const a=m.querySelectorAll("coral-nav-button");await t(a).toHaveLength(2);const[r,o]=Array.from(a,d=>d.getBoundingClientRect());await t(r.top).toBe(o.top),await t(r.right).toBeLessThan(o.left);for(const[d,g]of a.entries()){await g.updateComplete;const b=g.shadowRoot.querySelector("button");await t(b).toBeVisible(),await t(b).toHaveAccessibleName(d===0?"Предыдущий отель":"Следующий отель"),await t(b.disabled).toBe(u.disabled)}}},z=["Example","Left","Up","Down","Disabled","CustomIcon","Pair"];var h,x,v;e.parameters={...e.parameters,docs:{...(h=e.parameters)==null?void 0:h.docs,source:{originalSource:`{
    name: 'Кнопка навигации',
    ...controlsFor('coral-nav-button'),
    render: renderComponent,
    play: async ({ canvasElement, canvas, args }) => {
        const host = canvasElement.querySelector('coral-nav-button');
        await host.updateComplete;
        const button = host.shadowRoot.querySelector('button');
        await expect(button).toBeVisible();
        await expect(button).toHaveAccessibleName(args.label || labels[args.preset]);
        await expect(button.disabled).toBe(args.disabled);
        await expect(button.querySelector('coral-icon')).toHaveAttribute('icon', args.icon || \`ui--chevron\${args.preset}--solid\`);
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(v=(x=e.parameters)==null?void 0:x.docs)==null?void 0:v.source}}};var w,y,f;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:"{ ...Example, name: 'Влево', args: { ...Example.args, preset: 'left' } }",...(f=(y=s.parameters)==null?void 0:y.docs)==null?void 0:f.source}}};var B,E,S;n.parameters={...n.parameters,docs:{...(B=n.parameters)==null?void 0:B.docs,source:{originalSource:"{ ...Example, name: 'Вверх', args: { ...Example.args, preset: 'up' } }",...(S=(E=n.parameters)==null?void 0:E.docs)==null?void 0:S.source}}};var C,q,A;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:"{ ...Example, name: 'Вниз', args: { ...Example.args, preset: 'down' } }",...(A=(q=c.parameters)==null?void 0:q.docs)==null?void 0:A.source}}};var H,_,L;l.parameters={...l.parameters,docs:{...(H=l.parameters)==null?void 0:H.docs,source:{originalSource:`{
    ...Example,
    name: 'Отключённая кнопка',
    args: { ...Example.args, disabled: true },
}`,...(L=(_=l.parameters)==null?void 0:_.docs)==null?void 0:L.source}}};var R,T,D;i.parameters={...i.parameters,docs:{...(R=i.parameters)==null?void 0:R.docs,source:{originalSource:`{
    ...Example,
    name: 'Своя иконка и подпись',
    args: { ...Example.args, icon: 'ui--rightarrow--regular', label: 'Следующий отель' },
}`,...(D=(T=i.parameters)==null?void 0:T.docs)==null?void 0:D.source}}};var V,N,O;p.parameters={...p.parameters,docs:{...(V=p.parameters)==null?void 0:V.docs,source:{originalSource:`{
    ...Example,
    name: 'Предыдущий и следующий отель',
    parameters: {
        controls: { include: ['shape', 'Форма', 'disabled', 'Отключена', 'theme', 'Тема'] },
        exampleHtml: \`<div style="display: flex; gap: 12px">
    <coral-nav-button preset="left" label="Предыдущий отель"></coral-nav-button>
    <coral-nav-button preset="right" label="Следующий отель"></coral-nav-button>
</div>\`,
    },
    play: async ({ canvasElement, args }) => {
        const hosts = canvasElement.querySelectorAll('coral-nav-button');
        await expect(hosts).toHaveLength(2);
        const [left, right] = Array.from(hosts, host => host.getBoundingClientRect());
        await expect(left.top).toBe(right.top);
        await expect(left.right).toBeLessThan(right.left);
        for (const [index, host] of hosts.entries()) {
            await host.updateComplete;
            const button = host.shadowRoot.querySelector('button');
            await expect(button).toBeVisible();
            await expect(button).toHaveAccessibleName(index === 0 ? 'Предыдущий отель' : 'Следующий отель');
            await expect(button.disabled).toBe(args.disabled);
        }
    },
}`,...(O=(N=p.parameters)==null?void 0:N.docs)==null?void 0:O.source}}};export{i as CustomIcon,l as Disabled,c as Down,e as Example,s as Left,p as Pair,n as Up,z as __namedExportsOrder,k as default};
