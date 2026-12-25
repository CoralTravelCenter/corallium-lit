import{s as R}from"./iframe-CzVUWUwz.js";import{c as A,r as T,a as _}from"./component-CB6SIJh8.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-DTw3pji1.js";R();const{expect:e}=__STORYBOOK_MODULE_TEST__,L={id:"coral-pager",title:"Слайдер/Индикатор страниц",component:"coral-pager",tags:["autodocs"],parameters:{docs:A}},p=_("coral-pager");p.argTypes.scale.control={type:"select",labels:{discrete:"Точки",continuous:"Непрерывная шкала",off:"Без шкалы"}};p.argTypes.shifters.control={type:"select",labels:{on:"Показать",off:"Скрыть"}};const t={name:"Индикатор страниц",...p,render:T,play:async({canvasElement:E,canvas:C,userEvent:o,args:a})=>{const m=E.querySelector("coral-pager");await m.updateComplete,await e(C.getByText("Скопировать")).toBeVisible();const n=m.shadowRoot;if(a.scale==="discrete"){const[c,g]=n.querySelectorAll('[part~="dot"]');await o.click(g),await e(g).toHaveAttribute("aria-current","true"),await o.click(c),await e(c).toHaveAttribute("aria-current","true")}a.scale==="off"&&await e(n.querySelector('[part~="scale"]')).toBeNull();const u=n.querySelectorAll("coral-nav-button");if(await e(u).toHaveLength(a.shifters==="on"?2:0),!u.length)return;const[s,q]=[...u].map(c=>c.shadowRoot.querySelector("button"));await e(s).toBeDisabled();const r=n.querySelector('[part="thumb"]'),d=r==null?void 0:r.getBoundingClientRect().left;await o.click(q),await e(s).toBeEnabled(),a.scale==="continuous"&&await e(r.getBoundingClientRect().left).toBeGreaterThan(d),await o.click(s),await e(s).toBeDisabled(),a.scale==="continuous"&&await e(r.getBoundingClientRect().left).toBe(d)}},i={...t,name:"Непрерывная шкала",args:{...t.args,scale:"continuous"}},l={...t,name:"Только стрелки",args:{...t.args,scale:"off"}},G=["Example","Continuous","Arrows"];var w,f,x;t.parameters={...t.parameters,docs:{...(w=t.parameters)==null?void 0:w.docs,source:{originalSource:`{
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
        await expect(arrows).toHaveLength(args.shifters === 'on' ? 2 : 0);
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
}`,...(x=(f=t.parameters)==null?void 0:f.docs)==null?void 0:x.source}}};var b,B,y;i.parameters={...i.parameters,docs:{...(b=i.parameters)==null?void 0:b.docs,source:{originalSource:`{
    ...Example,
    name: 'Непрерывная шкала',
    args: { ...Example.args, scale: 'continuous' },
}`,...(y=(B=i.parameters)==null?void 0:B.docs)==null?void 0:y.source}}};var v,h,S;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
    ...Example,
    name: 'Только стрелки',
    args: { ...Example.args, scale: 'off' },
}`,...(S=(h=l.parameters)==null?void 0:h.docs)==null?void 0:S.source}}};export{l as Arrows,i as Continuous,t as Example,G as __namedExportsOrder,L as default};
