import{s as b}from"./iframe-rfeS2Q5J.js";import{c as d,r as w,a as h}from"./component-B3vTlAIy.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-B-V1VCHm.js";b();const{expect:t}=__STORYBOOK_MODULE_TEST__,v={id:"coral-contact-generic",title:"Контакты/Контакты Coral",component:"coral-contact-generic",tags:["autodocs"],parameters:{docs:d}},e={name:"Контакты Coral",...h("coral-contact-generic"),render:w,play:async({canvasElement:u,canvas:m})=>{const c=u.querySelector("coral-contact-generic");await c.updateComplete;const n=c.shadowRoot.querySelectorAll("coral-contact");await t(n).toHaveLength(2);for(const r of n){const o=r.querySelector('[slot="action-link"]'),a=r.querySelector('[slot="action-button"] a'),s="tel:"+o.textContent.replace(/[^+\d]/g,"");await t(o).toBeVisible(),await t(o).toHaveAttribute("href",s),await t(a).toBeVisible(),await t(a).toHaveAttribute("href",s),await t(a).toHaveAccessibleName(/Позвонить/)}await t(m.getByText("Скопировать")).toBeVisible()}},C=["Example"];var l,i,p;e.parameters={...e.parameters,docs:{...(l=e.parameters)==null?void 0:l.docs,source:{originalSource:`{
    name: 'Контакты Coral',
    ...controlsFor('coral-contact-generic'),
    render: renderComponent,
    play: async ({ canvasElement, canvas }) => {
        const block = canvasElement.querySelector('coral-contact-generic');
        await block.updateComplete;
        const contacts = block.shadowRoot.querySelectorAll('coral-contact');
        await expect(contacts).toHaveLength(2);
        for (const contact of contacts) {
            const phone = contact.querySelector('[slot="action-link"]');
            const button = contact.querySelector('[slot="action-button"] a');
            const href = 'tel:' + phone.textContent.replace(/[^+\\d]/g, '');
            await expect(phone).toBeVisible();
            await expect(phone).toHaveAttribute('href', href);
            await expect(button).toBeVisible();
            await expect(button).toHaveAttribute('href', href);
            await expect(button).toHaveAccessibleName(/Позвонить/);
        }
        await expect(canvas.getByText('Скопировать')).toBeVisible();
    },
}`,...(p=(i=e.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};export{e as Example,C as __namedExportsOrder,v as default};
