import{s as i}from"./iframe-DirzvS_A.js";import{c as u,r as m,a as d}from"./component-BsjxnQEu.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-D8pV6X7H.js";i();const{expect:p,waitFor:w}=__STORYBOOK_MODULE_TEST__,_={id:"coral-popup",title:"Всплывающие элементы/Всплывающее окно",component:"coral-popup",tags:["autodocs"],parameters:{docs:u}},o={name:"Всплывающее окно",...d("coral-popup"),render:m,play:async({canvas:s,canvasElement:l,userEvent:a})=>{const t=l.querySelector("coral-popup");await a.click(s.getByRole("button",{name:"Посмотреть предложение"})),await t.updateComplete;const e=t.shadowRoot.querySelector("dialog");await p(e).toHaveAttribute("open"),await a.click(e.querySelector('[part="popup-close"]')),await w(()=>p(e.open).toBe(!1))}},v=["Example"];var r,n,c;o.parameters={...o.parameters,docs:{...(r=o.parameters)==null?void 0:r.docs,source:{originalSource:`{
    name: 'Всплывающее окно',
    ...controlsFor('coral-popup'),
    render: renderComponent,
    play: async ({ canvas, canvasElement, userEvent }) => {
        const popup = canvasElement.querySelector('coral-popup');
        await userEvent.click(canvas.getByRole('button', { name: 'Посмотреть предложение' }));
        await popup.updateComplete;
        const dialog = popup.shadowRoot.querySelector('dialog');
        await expect(dialog).toHaveAttribute('open');
        await userEvent.click(dialog.querySelector('[part="popup-close"]'));
        await waitFor(() => expect(dialog.open).toBe(false));
    },
}`,...(c=(n=o.parameters)==null?void 0:n.docs)==null?void 0:c.source}}};export{o as Example,v as __namedExportsOrder,_ as default};
