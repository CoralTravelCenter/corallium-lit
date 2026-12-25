import{b as g,s as w}from"./iframe-Ddn1Dtm2.js";import{c as y,r as C,a as v}from"./component-BG0NeuQn.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-CrdODrRP.js";w();const{expect:o}=__STORYBOOK_MODULE_TEST__,_={id:"coral-button-group",title:"Кнопки/Группа кнопок",component:"coral-button-group",tags:["autodocs"],parameters:{docs:y}},n={name:"Группа кнопок",...v("coral-button-group"),render:C},r={name:"Приоритет оформления группы",render:()=>g`
        <main class="guide component-guide component-example">
            <section class="demo" data-component="coral-button-group">
                <coral-button-group trait="ghost">
                    <coral-button primary trait="inline"><button type="button">Забронировать</button></coral-button>
                    <coral-button trait="pale"><button type="button">Изменить даты</button></coral-button>
                </coral-button-group>
            </section>
        </main>
    `,play:async({canvas:u})=>{const i=u.getByRole("button",{name:"Забронировать"}),t=i.closest("coral-button"),e=t.closest("coral-button-group"),p=u.getByRole("button",{name:"Изменить даты"}).closest("coral-button");await Promise.all([t.updateComplete,p.updateComplete]),await o(i).toBeVisible(),await o(p).toHaveAttribute("trait","ghost"),await o(t).not.toHaveAttribute("trait"),e.setAttribute("primary-trait","pale"),await e.updateComplete,await t.updateComplete,await o(t).toHaveAttribute("trait","pale"),t.primary=!1,await t.updateComplete,await o(t).toHaveAttribute("trait","ghost"),t.primary=!0,e.removeAttribute("primary-trait"),await e.updateComplete,await t.updateComplete,await o(t).not.toHaveAttribute("trait");const a=document.createElement("coral-button-group");a.primaryTrait="inline",e.after(a),a.append(t),await t.updateComplete,await o(t).toHaveAttribute("trait","inline"),e.prepend(t),a.remove(),await t.updateComplete,await o(t).not.toHaveAttribute("trait")}},B=["Example","TraitPriority"];var c,s,l;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
    name: 'Группа кнопок',
    ...controlsFor('coral-button-group'),
    render: renderComponent,
}`,...(l=(s=n.parameters)==null?void 0:s.docs)==null?void 0:l.source}}};var m,b,d;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
    name: 'Приоритет оформления группы',
    render: () => html\`
        <main class="guide component-guide component-example">
            <section class="demo" data-component="coral-button-group">
                <coral-button-group trait="ghost">
                    <coral-button primary trait="inline"><button type="button">Забронировать</button></coral-button>
                    <coral-button trait="pale"><button type="button">Изменить даты</button></coral-button>
                </coral-button-group>
            </section>
        </main>
    \`,
    play: async ({ canvas }) => {
        const action = canvas.getByRole('button', { name: 'Забронировать' });
        const button = action.closest('coral-button');
        const group = button.closest('coral-button-group');
        const other = canvas.getByRole('button', { name: 'Изменить даты' }).closest('coral-button');
        await Promise.all([button.updateComplete, other.updateComplete]);
        await expect(action).toBeVisible();
        await expect(other).toHaveAttribute('trait', 'ghost');
        await expect(button).not.toHaveAttribute('trait');

        group.setAttribute('primary-trait', 'pale');
        await group.updateComplete;
        await button.updateComplete;
        await expect(button).toHaveAttribute('trait', 'pale');
        button.primary = false;
        await button.updateComplete;
        await expect(button).toHaveAttribute('trait', 'ghost');

        button.primary = true;
        group.removeAttribute('primary-trait');
        await group.updateComplete;
        await button.updateComplete;
        await expect(button).not.toHaveAttribute('trait');

        const secondGroup = document.createElement('coral-button-group');
        secondGroup.primaryTrait = 'inline';
        group.after(secondGroup);
        secondGroup.append(button);
        await button.updateComplete;
        await expect(button).toHaveAttribute('trait', 'inline');
        group.prepend(button);
        secondGroup.remove();
        await button.updateComplete;
        await expect(button).not.toHaveAttribute('trait');
    },
}`,...(d=(b=r.parameters)==null?void 0:b.docs)==null?void 0:d.source}}};export{n as Example,r as TraitPriority,B as __namedExportsOrder,_ as default};
