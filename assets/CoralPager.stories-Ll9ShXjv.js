import{s as R}from"./iframe-wlBBHLeI.js";import{r as A,a as T}from"./component-C8SQkIPK.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-Bdv5RMOH.js";R();const{expect:e}=__STORYBOOK_MODULE_TEST__,O={id:"coral-pager",title:"Слайдер/Индикатор страниц",component:"coral-pager",tags:["!dev"]},u=T("coral-pager");u.argTypes.shifters.if={arg:"scale",neq:"off"};u.argTypes.scale.control={type:"select",labels:{discrete:"Точки",continuous:"Непрерывная шкала",off:"Без шкалы"}};u.argTypes.shifters.control={type:"select",labels:{on:"Показать",off:"Скрыть"}};const t={name:"Индикатор страниц",...u,render:A,play:async({canvasElement:E,canvas:q,userEvent:o,args:a})=>{const g=E.querySelector("coral-pager");await g.updateComplete,await e(q.getByText("Скопировать")).toBeVisible();const n=g.shadowRoot;if(a.scale==="discrete"){const[c,f]=n.querySelectorAll('[part~="dot"]');await o.click(f),await e(f).toHaveAttribute("aria-current","true"),await o.click(c),await e(c).toHaveAttribute("aria-current","true")}a.scale==="off"&&await e(n.querySelector('[part~="scale"]')).toBeNull();const p=n.querySelectorAll("coral-nav-button");if(await e(p).toHaveLength(a.scale==="off"||a.shifters==="on"?2:0),!p.length)return;const[s,C]=[...p].map(c=>c.shadowRoot.querySelector("button"));await e(s).toBeDisabled();const r=n.querySelector('[part="thumb"]'),d=r==null?void 0:r.getBoundingClientRect().left;await o.click(C),await e(s).toBeEnabled(),a.scale==="continuous"&&await e(r.getBoundingClientRect().left).toBeGreaterThan(d),await o.click(s),await e(s).toBeDisabled(),a.scale==="continuous"&&await e(r.getBoundingClientRect().left).toBe(d)}},i={tags:["!dev"],...t,name:"Непрерывная шкала",args:{...t.args,scale:"continuous"}},l={tags:["!dev"],...t,name:"Только стрелки",args:{...t.args,scale:"off"}},L=["Example","Continuous","Arrows"];var m,w,v;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
    name: 'Индикатор страниц',
    ...controls,
    render: renderComponent,
    play: async ({ canvasElement, canvas, userEvent, args }) => {
        const pager = canvasElement.querySelector('coral-pager');
        await pager.updateComplete;
        await expect(canvas.getByText('Скопировать')).toBeVisible();
        const root = pager.shadowRoot;
        if (args.scale === 'discrete') {
            const [first, second] = root.querySelectorAll('[part~="dot"]');
            await userEvent.click(second);
            await expect(second).toHaveAttribute('aria-current', 'true');
            await userEvent.click(first);
            await expect(first).toHaveAttribute('aria-current', 'true');
        }
        if (args.scale === 'off') await expect(root.querySelector('[part~="scale"]')).toBeNull();
        const arrows = root.querySelectorAll('coral-nav-button');
        await expect(arrows).toHaveLength(args.scale === 'off' || args.shifters === 'on' ? 2 : 0);
        if (!arrows.length) return;
        const [prev, next] = [...arrows].map(arrow => arrow.shadowRoot.querySelector('button'));
        await expect(prev).toBeDisabled();
        const thumb = root.querySelector('[part="thumb"]');
        const start = thumb?.getBoundingClientRect().left;
        await userEvent.click(next);
        await expect(prev).toBeEnabled();
        if (args.scale === 'continuous') await expect(thumb.getBoundingClientRect().left).toBeGreaterThan(start);
        await userEvent.click(prev);
        await expect(prev).toBeDisabled();
        if (args.scale === 'continuous') await expect(thumb.getBoundingClientRect().left).toBe(start);
    },
}`,...(v=(w=t.parameters)==null?void 0:w.docs)==null?void 0:v.source}}};var x,b,y;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Непрерывная шкала',
    args: { ...Example.args, scale: 'continuous' },
}`,...(y=(b=i.parameters)==null?void 0:b.docs)==null?void 0:y.source}}};var B,h,S;l.parameters={...l.parameters,docs:{...(B=l.parameters)==null?void 0:B.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Только стрелки',
    args: { ...Example.args, scale: 'off' },
}`,...(S=(h=l.parameters)==null?void 0:h.docs)==null?void 0:S.source}}};export{l as Arrows,i as Continuous,t as Example,L as __namedExportsOrder,O as default};
