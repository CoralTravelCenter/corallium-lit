import{s as i}from"./iframe-rfeS2Q5J.js";import{c as p,r as m,a as d}from"./component-B3vTlAIy.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-B-V1VCHm.js";i();const{expect:o}=__STORYBOOK_MODULE_TEST__,y={id:"coral-tabs",title:"Навигация/Вкладки",component:"coral-tabs",tags:["autodocs"],parameters:{docs:p}},a={name:"Вкладки",...d("coral-tabs"),render:m,play:async({canvas:t,userEvent:e})=>{const[c,l]=await t.findAllByRole("tab");await e.click(l),await o(t.getByRole("tabpanel")).toHaveTextContent("Пешие маршруты"),await e.click(c),await o(t.getByRole("tabpanel")).toHaveTextContent("Песчаный пляж")}},_=["Example"];var n,s,r;a.parameters={...a.parameters,docs:{...(n=a.parameters)==null?void 0:n.docs,source:{originalSource:`{
    name: 'Вкладки',
    ...controlsFor('coral-tabs'),
    render: renderComponent,
    play: async ({ canvas, userEvent }) => {
        const [sea, mountains] = await canvas.findAllByRole('tab');
        await userEvent.click(mountains);
        await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Пешие маршруты');
        await userEvent.click(sea);
        await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Песчаный пляж');
    },
}`,...(r=(s=a.parameters)==null?void 0:s.docs)==null?void 0:r.source}}};export{a as Example,_ as __namedExportsOrder,y as default};
