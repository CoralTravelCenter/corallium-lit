import{s as u}from"./iframe-CBfYLOiI.js";import{c as d,r as m,a as g}from"./component-CqMp7Y42.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-CY072yGB.js";u();const{expect:c}=__STORYBOOK_MODULE_TEST__,v={id:"coral-pager",title:"Слайдер/Индикатор страниц",component:"coral-pager",tags:["autodocs"],parameters:{docs:d}},e={name:"Индикатор страниц",...g("coral-pager"),render:m,play:async({canvasElement:p,userEvent:r,args:l})=>{if(l.scale!=="discrete")return;const t=p.querySelector("coral-pager");await t.updateComplete;const[a,o]=t.shadowRoot.querySelectorAll('[part~="dot"]');await r.click(o),await c(o).toHaveAttribute("aria-current","true"),await r.click(a),await c(a).toHaveAttribute("aria-current","true")}},y=["Example"];var n,s,i;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
    name: 'Индикатор страниц',
    ...controlsFor('coral-pager'),
    render: renderComponent,
    play: async ({ canvasElement, userEvent, args }) => {
        if (args.scale !== 'discrete') return;
        const pager = canvasElement.querySelector('coral-pager');
        await pager.updateComplete;
        const [first, second] = pager.shadowRoot.querySelectorAll('[part~="dot"]');
        await userEvent.click(second);
        await expect(second).toHaveAttribute('aria-current', 'true');
        await userEvent.click(first);
        await expect(first).toHaveAttribute('aria-current', 'true');
    },
}`,...(i=(s=e.parameters)==null?void 0:s.docs)==null?void 0:i.source}}};export{e as Example,y as __namedExportsOrder,v as default};
