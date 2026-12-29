import{s as L}from"./iframe-wpoJpddz.js";import{c as M,n as G,t as I,b as D}from"./component-C3X7vrUA.js";import"./preload-helper-Dp1pzeXC.js";import"./blocks-BtsLTxS4.js";L();const{expect:a,waitFor:f}=__STORYBOOK_MODULE_TEST__,Y={id:"coral-tabs",title:"Навигация/Вкладки",component:"coral-tabs",tags:["autodocs"],parameters:{docs:M}},c=[...D,["Экскурсии","Прогуляйтесь по старому городу с гидом и загляните на местный рынок."]];function l(t){return G("coral-tabs",t,I(t))}const n={name:"Вкладки",...l(D),play:async({canvas:t,userEvent:e,args:b})=>{const x=await t.findAllByRole("tab"),o=x.filter(r=>!r.parentElement.hasAttribute("disabled")),s=o[0],m=o.at(-1),y=s.closest("coral-tabs").shadowRoot.querySelector('[role="tablist"]'),i=async r=>{const g=t.getByRole("tabpanel");await a(g).toBeVisible(),await a(g.id).toBe(r.getAttribute("aria-controls")),await a(r).toHaveAttribute("aria-selected","true"),await a(g.textContent).toBe(b["text"+(x.indexOf(r)+1)])};await i(s),await e.click(o[1]),await i(o[1]),await e.click(s),await e.keyboard("{ArrowRight}"),await a(o[1]).toHaveFocus(),await i(o[1]),await e.keyboard("{ArrowLeft}"),await a(s).toHaveFocus(),await e.keyboard("{End}"),await a(m).toHaveFocus(),await i(m),await f(()=>a(m.getBoundingClientRect().right).toBeLessThanOrEqual(y.getBoundingClientRect().right+1)),await e.keyboard("{Home}"),await i(s),await f(()=>a(s.getBoundingClientRect().left).toBeGreaterThanOrEqual(y.getBoundingClientRect().left-1)),await a(s).toHaveFocus(),s.blur()}},p={...n,name:"Три вкладки",...l(c)},d={...n,name:"Недоступная вкладка",...l([c[0],["В горах","Маршруты откроются после схода снега."," disabled"],c[2]]),play:async t=>{const e=await t.canvas.findAllByRole("tab");await a(e[1]).toBeDisabled(),await n.play(t)}},u={...n,name:"Много вкладок",...l([...c,["Семейный отдых","Пока дети играют в клубе, родители могут отдохнуть у бассейна."],["Спа и велнес","Начните день с йоги, а вечером загляните в хаммам."],["Гастрономические туры","Научитесь готовить местные блюда на мастер-классе у шефа."],["Морские круизы","Посетите несколько островов за одну поездку."],["Активный отдых","Выберите веломаршрут вдоль берега или сплав по реке."],["Выходные в городе","За два дня можно обойти главные музеи и прогуляться по набережной."],["Зимние каникулы","Соберите семью на горнолыжном курорте с учебными склонами."]])},V=["ui--seawaves--regular","ui--map--regular","ui--camera--regular"],w={...n,name:"Вкладки с иконками",...l(c.map(([t,e],b)=>[t,e,` icon-prefix="${V[b]}"`]))},j=["Example","Three","Disabled","Many","WithIcons"];var B,v,h;n.parameters={...n.parameters,docs:{...(B=n.parameters)==null?void 0:B.docs,source:{originalSource:`{
    name: 'Вкладки',
    ...tabs(restTabs),
    play: async ({ canvas, userEvent, args }) => {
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
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};var E,k,R;p.parameters={...p.parameters,docs:{...(E=p.parameters)==null?void 0:E.docs,source:{originalSource:`{
    ...Example,
    name: 'Три вкладки',
    ...tabs(trips),
}`,...(R=(k=p.parameters)==null?void 0:k.docs)==null?void 0:R.source}}};var A,H,T;d.parameters={...d.parameters,docs:{...(A=d.parameters)==null?void 0:A.docs,source:{originalSource:`{
    ...Example,
    name: 'Недоступная вкладка',
    ...tabs([trips[0], ['В горах', 'Маршруты откроются после схода снега.', ' disabled'], trips[2]]),
    play: async context => {
        const actions = await context.canvas.findAllByRole('tab');
        await expect(actions[1]).toBeDisabled();
        await Example.play(context);
    },
}`,...(T=(H=d.parameters)==null?void 0:H.docs)==null?void 0:T.source}}};var C,F,O;u.parameters={...u.parameters,docs:{...(C=u.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
    ...Example,
    name: 'Вкладки с иконками',
    ...tabs(trips.map(([name, text], index) => [name, text, \` icon-prefix="\${icons[index]}"\`])),
}`,...(q=(_=w.parameters)==null?void 0:_.docs)==null?void 0:q.source}}};export{d as Disabled,n as Example,u as Many,p as Three,w as WithIcons,j as __namedExportsOrder,Y as default};
