import{s as M}from"./iframe-C3FoM_ZB.js";import{c as G,t as I,n as V,b as W,d as D}from"./component-DpdPKypY.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-ByTW5QxF.js";M();const{expect:a,waitFor:f}=__STORYBOOK_MODULE_TEST__,z={id:"coral-tabs",title:"Навигация/Вкладки",component:"coral-tabs",tags:["autodocs"],parameters:{docs:G}},l=[...D,["Экскурсии","Прогуляйтесь по старому городу с гидом и загляните на местный рынок."]];function p(t){return V("coral-tabs",t,W(t))}const n={name:"Вкладки",...p(D),play:async({canvas:t,userEvent:e,args:i,globals:L})=>{i=I(i,L);const x=await t.findAllByRole("tab"),o=x.filter(c=>!c.parentElement.hasAttribute("disabled")),s=o[0],m=o.at(-1),y=s.closest("coral-tabs").shadowRoot.querySelector('[role="tablist"]'),r=async c=>{const g=t.getByRole("tabpanel");await a(g).toBeVisible(),await a(g.id).toBe(c.getAttribute("aria-controls")),await a(c).toHaveAttribute("aria-selected","true"),await a(g.textContent).toBe(i["text"+(x.indexOf(c)+1)])};await r(s),await e.click(o[1]),await r(o[1]),await e.click(s),await e.keyboard("{ArrowRight}"),await a(o[1]).toHaveFocus(),await r(o[1]),await e.keyboard("{ArrowLeft}"),await a(s).toHaveFocus(),await e.keyboard("{End}"),await a(m).toHaveFocus(),await r(m),await f(()=>a(m.getBoundingClientRect().right).toBeLessThanOrEqual(y.getBoundingClientRect().right+1)),await e.keyboard("{Home}"),await r(s),await f(()=>a(s.getBoundingClientRect().left).toBeGreaterThanOrEqual(y.getBoundingClientRect().left-1)),await a(s).toHaveFocus(),s.blur()}},d={tags:["!dev"],...n,name:"Три вкладки",...p(l)},b={...n,name:"Недоступная вкладка",...p([l[0],["В горах","Маршруты откроются после схода снега."," disabled"],l[2]]),play:async t=>{const e=await t.canvas.findAllByRole("tab");await a(e[1]).toBeDisabled(),await n.play(t)}},u={...n,name:"Много вкладок",...p([...l,["Семейный отдых","Пока дети играют в клубе, родители могут отдохнуть у бассейна."],["Спа и велнес","Начните день с йоги, а вечером загляните в хаммам."],["Гастрономические туры","Научитесь готовить местные блюда на мастер-классе у шефа."],["Морские круизы","Посетите несколько островов за одну поездку."],["Активный отдых","Выберите веломаршрут вдоль берега или сплав по реке."],["Выходные в городе","За два дня можно обойти главные музеи и прогуляться по набережной."],["Зимние каникулы","Соберите семью на горнолыжном курорте с учебными склонами."]])},$=["ui--seawaves--regular","ui--map--regular","ui--camera--regular"],w={tags:["!dev"],...n,name:"Вкладки с иконками",...p(l.map(([t,e],i)=>[t,e,` icon-prefix="${$[i]}"`]))},J=["Example","Three","Disabled","Many","WithIcons"];var v,h,B;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
    name: 'Вкладки',
    ...tabs(restTabs),
    play: async ({ canvas, userEvent, args, globals }) => {
        args = typographyArgs(args, globals);
        const actions = await canvas.findAllByRole('tab');
        const available = actions.filter(action => !action.parentElement.hasAttribute('disabled'));
        const first = available[0];
        const last = available.at(-1);
        const list = first.closest('coral-tabs').shadowRoot.querySelector('[role="tablist"]');
        const check = async action => {
            const panel = canvas.getByRole('tabpanel');
            await expect(panel).toBeVisible();
            await expect(panel.id).toBe(action.getAttribute('aria-controls'));
            await expect(action).toHaveAttribute('aria-selected', 'true');
            await expect(panel.textContent).toBe(args['text' + (actions.indexOf(action) + 1)]);
        };
        await check(first);
        await userEvent.click(available[1]);
        await check(available[1]);
        await userEvent.click(first);
        await userEvent.keyboard('{ArrowRight}');
        await expect(available[1]).toHaveFocus();
        await check(available[1]);
        await userEvent.keyboard('{ArrowLeft}');
        await expect(first).toHaveFocus();
        await userEvent.keyboard('{End}');
        await expect(last).toHaveFocus();
        await check(last);
        await waitFor(() => expect(last.getBoundingClientRect().right).toBeLessThanOrEqual(list.getBoundingClientRect().right + 1));
        await userEvent.keyboard('{Home}');
        await check(first);
        await waitFor(() => expect(first.getBoundingClientRect().left).toBeGreaterThanOrEqual(list.getBoundingClientRect().left - 1));
        await expect(first).toHaveFocus();
        first.blur();
    },
}`,...(B=(h=n.parameters)==null?void 0:h.docs)==null?void 0:B.source}}};var E,k,R;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Три вкладки',
    ...tabs(trips),
}`,...(R=(k=d.parameters)==null?void 0:k.docs)==null?void 0:R.source}}};var A,H,T;b.parameters={...b.parameters,docs:{...(A=b.parameters)==null?void 0:A.docs,source:{originalSource:`{
    ...Example,
    name: 'Недоступная вкладка',
    ...tabs([trips[0], ['В горах', 'Маршруты откроются после схода снега.', ' disabled'], trips[2]]),
    play: async context => {
        const actions = await context.canvas.findAllByRole('tab');
        await expect(actions[1]).toBeDisabled();
        await Example.play(context);
    },
}`,...(T=(H=b.parameters)==null?void 0:H.docs)==null?void 0:T.source}}};var C,F,O;u.parameters={...u.parameters,docs:{...(C=u.parameters)==null?void 0:C.docs,source:{originalSource:`{
    ...Example,
    name: 'Много вкладок',
    ...tabs([
        ...trips,
        ['Семейный отдых', 'Пока дети играют в клубе, родители могут отдохнуть у бассейна.'],
        ['Спа и велнес', 'Начните день с йоги, а вечером загляните в хаммам.'],
        ['Гастрономические туры', 'Научитесь готовить местные блюда на мастер-классе у шефа.'],
        ['Морские круизы', 'Посетите несколько островов за одну поездку.'],
        ['Активный отдых', 'Выберите веломаршрут вдоль берега или сплав по реке.'],
        ['Выходные в городе', 'За два дня можно обойти главные музеи и прогуляться по набережной.'],
        ['Зимние каникулы', 'Соберите семью на горнолыжном курорте с учебными склонами.'],
    ]),
}`,...(O=(F=u.parameters)==null?void 0:F.docs)==null?void 0:O.source}}};var S,_,q;w.parameters={...w.parameters,docs:{...(S=w.parameters)==null?void 0:S.docs,source:{originalSource:`{
    tags: ['!dev'],
    ...Example,
    name: 'Вкладки с иконками',
    ...tabs(trips.map(([name, text], index) => [name, text, \` icon-prefix="\${icons[index]}"\`])),
}`,...(q=(_=w.parameters)==null?void 0:_.docs)==null?void 0:q.source}}};export{b as Disabled,n as Example,u as Many,d as Three,w as WithIcons,J as __namedExportsOrder,z as default};
