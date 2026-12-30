import{s as h}from"./iframe-wPs_igDk.js";import{i as x,b as g,c as f}from"./builder-DYw0_y5H.js";import{c as S,r as B,a as C}from"./component-BaXitkrN.js";import"./preload-helper-Dp1pzeXC.js";import"./accordion-DIWaWXth.js";import"./blocks-DYhHUdYE.js";h();const{expect:e}=__STORYBOOK_MODULE_TEST__,H={id:"coral-contact-generic",title:"Контакты/Контакты Coral",component:"coral-contact-generic",tags:["autodocs"],parameters:{docs:S}},t={name:"Контакты Coral",...C("coral-contact-generic"),render:B,play:async({canvasElement:a,canvas:y})=>{const r=a.querySelector("coral-contact-generic");await r.updateComplete;const s=r.shadowRoot.querySelectorAll("coral-contact");await e(s).toHaveLength(2);for(const i of s){const n=i.querySelector('[slot="action-link"]'),c=i.querySelector('[slot="action-button"] a'),l="tel:"+n.textContent.replace(/[^+\d]/g,"");await e(n).toBeVisible(),await e(n).toHaveAttribute("href",l),await e(c).toBeVisible(),await e(c).toHaveAttribute("href",l),await e(c).toHaveAccessibleName(/Позвонить/)}await e(y.getByText("Скопировать")).toBeVisible()}},o={name:"Конструктор",parameters:g,args:{wrapSection:!0},render:x,play:async a=>{await f(a),await t.play(a)}},V=["Example","Builder"];var p,m,u;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
}`,...(u=(m=t.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var d,b,w;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
    name: 'Конструктор',
    parameters: builderParameters,
    args: { wrapSection: true },
    render: renderGenericContact,
    play: async context => {
        await checkBuilder(context);
        await Example.play(context);
    },
}`,...(w=(b=o.parameters)==null?void 0:b.docs)==null?void 0:w.source}}};export{o as Builder,t as Example,V as __namedExportsOrder,H as default};
