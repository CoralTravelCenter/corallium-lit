import{s as d}from"./iframe-9-cS0r6I.js";import{c as u,r as y,a as w}from"./component-CUh_AbfZ.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-EkJKCwN-.js";d();const{expect:t}=__STORYBOOK_MODULE_TEST__,v={id:"coral-accordion",title:"Аккордеон и подсказки/Аккордеон",component:"coral-accordion",tags:["autodocs"],parameters:{docs:u}},o={name:"Аккордеон",...w("coral-accordion"),render:y,play:async({canvasElement:l,userEvent:n})=>{const c=l.querySelectorAll("coral-accordion");await t(c).toHaveLength(1);const r=c[0];await r.updateComplete;const e=r.shadowRoot.querySelector("summary"),a=e.parentElement,s=a.open;await n.click(e),await t(a.open).toBe(!s),await n.click(e),await t(a.open).toBe(s)}},B=["Example"];var i,m,p;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:`{
    name: 'Аккордеон',
    ...controlsFor('coral-accordion'),
    render: renderComponent,
    play: async ({ canvasElement, userEvent }) => {
        const items = canvasElement.querySelectorAll('coral-accordion');
        await expect(items).toHaveLength(1);
        const accordion = items[0];
        await accordion.updateComplete;
        const summary = accordion.shadowRoot.querySelector('summary');
        const details = summary.parentElement;
        const open = details.open;
        await userEvent.click(summary);
        await expect(details.open).toBe(!open);
        await userEvent.click(summary);
        await expect(details.open).toBe(open);
    },
}`,...(p=(m=o.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{o as Example,B as __namedExportsOrder,v as default};
