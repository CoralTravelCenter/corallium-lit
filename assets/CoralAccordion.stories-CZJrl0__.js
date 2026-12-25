import{s as l}from"./iframe-BvDSNfHb.js";import{c as d,r as u,a as y}from"./component-Bl-N5zfS.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-4PNS7Snp.js";l();const{expect:c}=__STORYBOOK_MODULE_TEST__,S={id:"coral-accordion",title:"Аккордеон и подсказки/Аккордеон",component:"coral-accordion",tags:["autodocs"],parameters:{docs:d}},o={name:"Аккордеон",...y("coral-accordion"),render:u,play:async({canvasElement:p,userEvent:n})=>{const t=p.querySelector("coral-accordion");await t.updateComplete;const e=t.shadowRoot.querySelector("summary"),a=e.parentElement,r=a.open;await n.click(e),await c(a.open).toBe(!r),await n.click(e),await c(a.open).toBe(r)}},B=["Example"];var s,m,i;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
    name: 'Аккордеон',
    ...controlsFor('coral-accordion'),
    render: renderComponent,
    play: async ({ canvasElement, userEvent }) => {
        const accordion = canvasElement.querySelector('coral-accordion');
        await accordion.updateComplete;
        const summary = accordion.shadowRoot.querySelector('summary');
        const details = summary.parentElement;
        const open = details.open;
        await userEvent.click(summary);
        await expect(details.open).toBe(!open);
        await userEvent.click(summary);
        await expect(details.open).toBe(open);
    },
}`,...(i=(m=o.parameters)==null?void 0:m.docs)==null?void 0:i.source}}};export{o as Example,B as __namedExportsOrder,S as default};
